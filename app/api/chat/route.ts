import { getFallbackReply } from "../../lib/biswa-fallback.ts";
import {
  buildBiswaSystemInstruction,
  deriveActions,
  MAX_HISTORY_TURNS,
  MAX_MESSAGE_CHARS,
} from "../../lib/biswa-knowledge.ts";
import { checkRateLimit } from "../../lib/biswa-rate-limit.ts";
import type { ApiChatMessage, ChatStreamEvent } from "../../lib/biswa-types.ts";

export const runtime = "nodejs";

const DEFAULT_MODEL = "gemini-3.5-flash-lite";
const UPSTREAM_TIMEOUT_MS = 15_000;

function encodeEvent(event: ChatStreamEvent): Uint8Array {
  return new TextEncoder().encode(`${JSON.stringify(event)}\n`);
}

function makeNdjsonResponse(events: ChatStreamEvent[], status = 200, extraHeaders?: Record<string, string>): Response {
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const event of events) {
        controller.enqueue(encodeEvent(event));
      }
      controller.close();
    },
  });

  return new Response(stream, {
    status,
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-store, no-transform",
      ...extraHeaders,
    },
  });
}

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "anonymous";
}

export function validateAndSanitizeMessages(body: unknown): ApiChatMessage[] | null {
  if (!body || typeof body !== "object") return null;
  const rawMessages = (body as { messages?: unknown }).messages;
  if (!Array.isArray(rawMessages) || rawMessages.length === 0) return null;

  const cleaned: ApiChatMessage[] = [];
  for (const item of rawMessages) {
    if (!item || typeof item !== "object") return null;
    const { role, content } = item as { role?: unknown; content?: unknown };
    if (role !== "user" && role !== "assistant") return null;
    if (typeof content !== "string") return null;
    const trimmed = content.trim();
    if (!trimmed) continue;
    cleaned.push({
      role,
      content: trimmed.slice(0, MAX_MESSAGE_CHARS),
    });
  }

  if (cleaned.length === 0) return null;
  const sliced = cleaned.slice(-MAX_HISTORY_TURNS);
  if (sliced.at(-1)?.role !== "user") return null;
  return sliced;
}

function formatConversationInput(messages: ApiChatMessage[]): string {
  if (messages.length === 1) {
    return messages[0].content;
  }
  const transcript = messages
    .slice(0, -1)
    .map((m) => `${m.role === "user" ? "Visitor" : "Biswa"}: ${m.content}`)
    .join("\n");
  const latest = messages[messages.length - 1].content;
  return `Previous conversation:\n${transcript}\n\nLatest visitor message:\n${latest}`;
}

export async function POST(request: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const messages = validateAndSanitizeMessages(body);
  if (!messages) {
    return Response.json(
      { error: "Please provide a valid messages array ending with a non-empty user message." },
      { status: 400 },
    );
  }

  const lastUserMessage = messages[messages.length - 1].content;
  const limit = checkRateLimit(getClientKey(request));
  if (!limit.allowed) {
    const throttled = getFallbackReply(lastUserMessage, { reason: "rate_limit" });
    return makeNdjsonResponse(
      [
        { type: "meta", source: "rate_limit", actions: throttled.actions },
        { type: "delta", text: throttled.text },
        { type: "done" },
      ],
      429,
      { "Retry-After": String(limit.retryAfterSec) },
    );
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    const fallback = getFallbackReply(lastUserMessage);
    return makeNdjsonResponse([
      { type: "meta", source: "fallback", actions: fallback.actions },
      { type: "delta", text: fallback.text },
      { type: "done" },
    ]);
  }

  const model = process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;
  const initialActions = deriveActions(lastUserMessage);

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let emittedText = "";
      let metaSent = false;
      const abortController = new AbortController();
      const timeoutId = setTimeout(() => abortController.abort(), UPSTREAM_TIMEOUT_MS);

      try {
        const { GoogleGenAI } = await import("@google/genai");
        const ai = new GoogleGenAI({ apiKey });

        const responseStream = await ai.interactions.create(
          {
            model,
            input: formatConversationInput(messages),
            system_instruction: buildBiswaSystemInstruction(),
            stream: true,
            store: false,
          },
          { signal: abortController.signal },
        );

        for await (const event of responseStream) {
          if (abortController.signal.aborted) break;
          if (event.event_type === "step.delta" && event.delta?.type === "text") {
            const chunk = event.delta.text ?? "";
            if (!chunk) continue;
            if (!metaSent) {
              controller.enqueue(
                encodeEvent({ type: "meta", source: "ai", actions: initialActions }),
              );
              metaSent = true;
            }
            emittedText += chunk;
            controller.enqueue(encodeEvent({ type: "delta", text: chunk }));
          }
        }

        if (!emittedText) {
          const fallback = getFallbackReply(lastUserMessage);
          controller.enqueue(
            encodeEvent({ type: "meta", source: "fallback", actions: fallback.actions }),
          );
          controller.enqueue(encodeEvent({ type: "delta", text: fallback.text }));
        } else {
          // Refine actions deterministically once full reply is known
          const refinedActions = deriveActions(lastUserMessage, emittedText);
          if (JSON.stringify(refinedActions) !== JSON.stringify(initialActions)) {
            controller.enqueue(
              encodeEvent({ type: "meta", source: "ai", actions: refinedActions }),
            );
          }
        }
      } catch {
        if (!emittedText) {
          const fallback = getFallbackReply(lastUserMessage);
          if (!metaSent) {
            controller.enqueue(
              encodeEvent({ type: "meta", source: "fallback", actions: fallback.actions }),
            );
          }
          controller.enqueue(encodeEvent({ type: "delta", text: fallback.text }));
        }
      } finally {
        clearTimeout(timeoutId);
        controller.enqueue(encodeEvent({ type: "done" }));
        controller.close();
      }
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-store, no-transform",
    },
  });
}
