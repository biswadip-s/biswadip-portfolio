import { getFallbackReply } from "../../lib/biswa-fallback.ts";
import {
  buildBiswaSystemInstruction,
  deriveActions,
  formatConversationInput,
  MAX_HISTORY_TURNS,
  MAX_MESSAGE_CHARS,
} from "../../lib/biswa-knowledge.ts";
import { checkRateLimit } from "../../lib/biswa-rate-limit.ts";
import type { ApiChatMessage, ChatStreamEvent } from "../../lib/biswa-types.ts";

export const runtime = "nodejs";

const DEFAULT_MODEL = "gemini-3.5-flash-lite";
const UPSTREAM_TIMEOUT_MS = 15_000;
const MAX_REQUEST_BYTES = 32_768;
const MAX_RAW_MESSAGES = 50;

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
  if (!Array.isArray(rawMessages) || rawMessages.length === 0 || rawMessages.length > MAX_RAW_MESSAGES) {
    return null;
  }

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

export async function POST(request: Request): Promise<Response> {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const parsedLength = Number(contentLengthHeader);
    if (Number.isFinite(parsedLength) && parsedLength > MAX_REQUEST_BYTES) {
      return Response.json({ error: "Request body is too large." }, { status: 413 });
    }
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return Response.json({ error: "Unable to read request body." }, { status: 400 });
  }
  if (new TextEncoder().encode(rawBody).byteLength > MAX_REQUEST_BYTES) {
    return Response.json({ error: "Request body is too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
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
  let abortController = new AbortController();
  let streamClosed = false;

  const stream = new ReadableStream<Uint8Array>({
    cancel() {
      streamClosed = true;
      abortController.abort();
    },
    async start(controller) {
      let emittedText = "";
      let metaSent = false;
      abortController = new AbortController();
      const onRequestAbort = () => abortController.abort();
      if (request.signal.aborted) {
        abortController.abort();
      } else {
        request.signal.addEventListener("abort", onRequestAbort, { once: true });
      }
      const timeoutId = setTimeout(() => abortController.abort(), UPSTREAM_TIMEOUT_MS);

      const safeEnqueue = (event: ChatStreamEvent) => {
        if (streamClosed) return;
        try {
          controller.enqueue(encodeEvent(event));
        } catch {
          streamClosed = true;
        }
      };

      const safeClose = () => {
        if (streamClosed) return;
        streamClosed = true;
        try {
          controller.close();
        } catch {
          // already closed/cancelled
        }
      };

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
          if (abortController.signal.aborted || streamClosed) break;
          if (event.event_type === "step.delta" && event.delta?.type === "text") {
            const chunk = event.delta.text ?? "";
            if (!chunk) continue;
            if (!metaSent) {
              safeEnqueue({ type: "meta", source: "ai", actions: initialActions });
              metaSent = true;
            }
            emittedText += chunk;
            safeEnqueue({ type: "delta", text: chunk });
          }
        }

        if (!request.signal.aborted && !streamClosed) {
          if (!emittedText) {
            const fallback = getFallbackReply(lastUserMessage);
            safeEnqueue({ type: "meta", source: "fallback", actions: fallback.actions });
            safeEnqueue({ type: "delta", text: fallback.text });
          } else if (!abortController.signal.aborted) {
            const refinedActions = deriveActions(lastUserMessage, emittedText);
            if (JSON.stringify(refinedActions) !== JSON.stringify(initialActions)) {
              safeEnqueue({ type: "meta", source: "ai", actions: refinedActions });
            }
          }
        }
      } catch {
        if (!request.signal.aborted && !streamClosed) {
          const fallback = getFallbackReply(lastUserMessage);
          if (!emittedText) {
            if (!metaSent) {
              safeEnqueue({ type: "meta", source: "fallback", actions: fallback.actions });
            }
            safeEnqueue({ type: "delta", text: fallback.text });
          } else {
            safeEnqueue({ type: "meta", source: "fallback", actions: fallback.actions });
            safeEnqueue({
              type: "delta",
              text: "\n\n(Live connection dropped — try again or reach Biswadip directly via Email/WhatsApp below.)",
            });
          }
        }
      } finally {
        clearTimeout(timeoutId);
        request.signal.removeEventListener("abort", onRequestAbort);
        safeEnqueue({ type: "done" });
        safeClose();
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
