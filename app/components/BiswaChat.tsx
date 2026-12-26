"use client";

import {
  type FormEvent,
  type KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { PROFILE, type ProjectId } from "../data/portfolio.ts";
import { MAX_MESSAGE_CHARS, sanitizeStoredMessages } from "../lib/biswa-knowledge.ts";
import type {
  BiswaMood,
  ChatAction,
  ChatMessage,
  ChatSource,
  ChatStreamEvent,
} from "../lib/biswa-types.ts";
import { BiswaAvatar } from "./BiswaAvatar.tsx";
import {
  ArrowUpRightIcon,
  CloseIcon,
  SendIcon,
  TrashIcon,
} from "./Icons.tsx";

const STORAGE_KEY = "biswa-chat-history-v1";
const NUDGE_DISMISSED_KEY = "biswa-nudge-dismissed-v1";
const SAFE_EXTERNAL_URL_RE = /^(https:\/\/|mailto:|\/resume\.pdf$)/;

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content: `Hey! I'm Biswa — the AI version of ${PROFILE.firstName}. Ask me about my projects, skills, services, availability, or how to start a project together.`,
};

const STARTER_CHIPS = [
  { label: "Projects", prompt: "Show me your featured projects" },
  { label: "Skills", prompt: "What are your core skills and tech stack?" },
  { label: "Hire me", prompt: "Can I hire you for a freelance project?" },
  { label: "Resume", prompt: "Share your resume and credentials" },
  { label: "Contact", prompt: "How can I contact you?" },
] as const;

interface BiswaChatProps {
  showTopButton: boolean;
  hasOpenModal?: boolean;
  onOpenProject: (projectId: ProjectId) => void;
  onJumpToContact: (mode: "freelance" | "fulltime", context: string) => void;
}

function makeId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function renderMessageContent(content: string) {
  const lines = content.split("\n");
  const blocks: Array<
    | { kind: "p"; text: string }
    | { kind: "ul"; items: string[] }
  > = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    const bulletMatch = line.match(/^(?:•|-|\*)\s+(.+)$/);
    if (bulletMatch) {
      const last = blocks.at(-1);
      if (last && last.kind === "ul") {
        last.items.push(bulletMatch[1]);
      } else {
        blocks.push({ kind: "ul", items: [bulletMatch[1]] });
      }
    } else {
      blocks.push({ kind: "p", text: line });
    }
  }

  if (blocks.length === 0) {
    return <p>{content}</p>;
  }

  return blocks.map((block, index) => {
    if (block.kind === "ul") {
      return (
        <ul key={index} className="biswa-msg-list">
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    }
    return <p key={index}>{block.text}</p>;
  });
}

function getSourceNote(source?: ChatSource): string | null {
  if (source === "fallback") return "Quick answer mode";
  if (source === "rate_limit") return "Live AI cooling down";
  return null;
}

export function BiswaChat({
  showTopButton,
  hasOpenModal = false,
  onOpenProject,
  onJumpToContact,
}: BiswaChatProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [mood, setMood] = useState<BiswaMood>("idle");
  const [showNudge, setShowNudge] = useState(false);

  const launcherRef = useRef<HTMLButtonElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const listEndRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const happyTimerRef = useRef<number | null>(null);
  const hydratedRef = useRef(false);

  /* Load session history & nudge dismissal after hydration */
  useEffect(() => {
    let nudgeTimer: number | null = null;
    const hydrateTimer = window.setTimeout(() => {
      try {
        const saved = window.sessionStorage.getItem(STORAGE_KEY);
        if (saved) {
          const sanitized = sanitizeStoredMessages(JSON.parse(saved));
          if (sanitized.length > 0) {
            setMessages(sanitized);
          }
        }
        const nudgeDismissed = window.sessionStorage.getItem(NUDGE_DISMISSED_KEY);
        if (!nudgeDismissed) {
          nudgeTimer = window.setTimeout(() => {
            setShowNudge(true);
          }, 1600);
        }
      } catch {
        // sessionStorage may be unavailable in private browsing
      }
      hydratedRef.current = true;
    }, 0);

    return () => {
      window.clearTimeout(hydrateTimer);
      if (nudgeTimer !== null) {
        window.clearTimeout(nudgeTimer);
      }
    };
  }, []);

  /* Save session history */
  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-24)));
    } catch {
      // ignore storage quota / privacy errors
    }
  }, [messages]);

  /* Auto-scroll on new messages */
  useEffect(() => {
    if (!open) return;
    listEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, open, isSending]);

  /* Focus composer when opened */
  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 120);
    return () => window.clearTimeout(id);
  }, [open]);

  /* Cleanup timers & requests on unmount */
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      if (happyTimerRef.current !== null) {
        window.clearTimeout(happyTimerRef.current);
      }
    };
  }, []);

  const dismissNudge = useCallback(() => {
    setShowNudge(false);
    try {
      window.sessionStorage.setItem(NUDGE_DISMISSED_KEY, "1");
    } catch {
      // ignore
    }
  }, []);

  const closeDrawer = useCallback(() => {
    setOpen(false);
    window.setTimeout(() => {
      launcherRef.current?.focus();
    }, 60);
  }, []);

  const openDrawer = useCallback(() => {
    dismissNudge();
    setOpen(true);
  }, [dismissNudge]);

  /* Escape key closes drawer and restores focus unless a higher modal is open */
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        if (hasOpenModal || document.querySelector('[aria-modal="true"]')) {
          return;
        }
        event.preventDefault();
        closeDrawer();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, hasOpenModal, closeDrawer]);

  const scheduleHappyReset = useCallback((hasActions: boolean) => {
    if (happyTimerRef.current !== null) {
      window.clearTimeout(happyTimerRef.current);
    }
    if (!hasActions) {
      setMood("idle");
      return;
    }
    setMood("happy");
    happyTimerRef.current = window.setTimeout(() => {
      setMood("idle");
      happyTimerRef.current = null;
    }, 2200);
  }, []);

  const sendMessage = useCallback(
    async (rawText: string) => {
      const text = rawText.trim().slice(0, MAX_MESSAGE_CHARS);
      if (!text || isSending) return;

      const userMessage: ChatMessage = {
        id: makeId(),
        role: "user",
        content: text,
      };
      const assistantId = makeId();
      const historyPayload = [...messages, userMessage]
        .filter((m) => m.id !== "welcome")
        .slice(-10)
        .map((m) => ({ role: m.role, content: m.content }));

      setMessages((prev) => [
        ...prev,
        userMessage,
        { id: assistantId, role: "assistant", content: "" },
      ]);
      setInput("");
      setIsSending(true);
      setMood("thinking");

      const controller = new AbortController();
      abortRef.current = controller;

      let receivedAnyText = false;
      let latestActions: ChatAction[] = [];

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: historyPayload }),
          signal: controller.signal,
        });

        const contentType = response.headers.get("content-type") ?? "";
        if (!contentType.includes("application/x-ndjson") || !response.body) {
          throw new Error(`Unexpected response (${response.status})`);
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          let newlineIndex = buffer.indexOf("\n");
          while (newlineIndex !== -1) {
            const line = buffer.slice(0, newlineIndex).trim();
            buffer = buffer.slice(newlineIndex + 1);
            newlineIndex = buffer.indexOf("\n");

            if (!line) continue;
            let event: ChatStreamEvent;
            try {
              event = JSON.parse(line) as ChatStreamEvent;
            } catch {
              continue;
            }

            if (event.type === "meta") {
              latestActions = event.actions;
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? { ...m, source: event.source, actions: event.actions }
                    : m,
                ),
              );
            } else if (event.type === "delta" && event.text) {
              if (!receivedAnyText) {
                receivedAnyText = true;
                setMood("talking");
              }
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? { ...m, content: m.content + event.text }
                    : m,
                ),
              );
            }
          }
        }

        if (!receivedAnyText) {
          throw new Error("Empty response");
        }
        scheduleHappyReset(latestActions.length > 0);
      } catch (err) {
        if ((err as { name?: string })?.name === "AbortError") {
          setMood("idle");
          return;
        }
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  source: "fallback",
                  content: `Sorry, I couldn't connect right now. You can reach ${PROFILE.firstName} directly at ${PROFILE.email} or on WhatsApp (${PROFILE.phone}).`,
                  actions: [
                    {
                      type: "external",
                      href: `mailto:${PROFILE.email}`,
                      label: "Email Biswadip",
                    },
                    {
                      type: "external",
                      href: PROFILE.whatsappHref,
                      label: "WhatsApp",
                    },
                  ],
                }
              : m,
          ),
        );
        scheduleHappyReset(true);
      } finally {
        if (abortRef.current === controller) {
          abortRef.current = null;
          setIsSending(false);
        }
      }
    },
    [isSending, messages, scheduleHappyReset],
  );

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage(input);
    }
  };

  const handleClear = () => {
    abortRef.current?.abort();
    setMessages([WELCOME_MESSAGE]);
    setMood("idle");
    setIsSending(false);
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handleAction = (action: ChatAction) => {
    if (action.type === "project") {
      onOpenProject(action.projectId);
      if (window.innerWidth <= 640) {
        setOpen(false);
      }
      return;
    }

    if (action.type === "section") {
      document
        .getElementById(action.sectionId)
        ?.scrollIntoView({ behavior: "smooth" });
      if (window.innerWidth <= 640) {
        setOpen(false);
      }
      return;
    }

    if (action.type === "contact") {
      onJumpToContact(action.mode, action.context);
      if (window.innerWidth <= 640) {
        setOpen(false);
      }
    }
  };

  return (
    <>
      {/* Nudge pill (shows once per session when closed) */}
      {!open && showNudge && (
        <div
          className={`biswa-nudge ${showTopButton ? "is-shifted" : ""}`}
          role="status"
        >
          <button
            type="button"
            className="biswa-nudge-btn"
            onClick={openDrawer}
          >
            Hi! I&apos;m <strong>Biswa</strong> — ask me anything
          </button>
          <button
            type="button"
            className="biswa-nudge-close"
            onClick={dismissNudge}
            aria-label="Dismiss greeting"
          >
            <CloseIcon className="icon-xs" />
          </button>
        </div>
      )}

      {/* Floating anime Biswa launcher */}
      <button
        ref={launcherRef}
        type="button"
        className={`biswa-launcher ${showTopButton ? "is-shifted" : ""} ${open ? "is-open" : ""}`}
        onClick={open ? closeDrawer : openDrawer}
        aria-expanded={open}
        aria-controls="biswa-chat-drawer"
        aria-label={open ? "Close Biswa chat" : "Chat with Biswa, AI version of Biswadip"}
      >
        <BiswaAvatar mood={open ? "idle" : mood} size="sm" showWave={!open} />
        <span className="biswa-launcher-label">
          <strong>Biswa</strong>
          <span>Ask AI me</span>
        </span>
      </button>

      {/* Chat Drawer */}
      {open && (
        <section
          id="biswa-chat-drawer"
          className="biswa-drawer"
          role="dialog"
          aria-modal="false"
          aria-label="Chat with Biswa"
        >
          <header className="biswa-header">
            <div className="biswa-header-id">
              <BiswaAvatar mood={mood} size="md" />
              <div>
                <h2>Biswa</h2>
                <p>
                  <span className="biswa-status-dot" aria-hidden="true" />
                  {mood === "thinking"
                    ? "Thinking..."
                    : mood === "talking"
                      ? "Replying..."
                      : `AI version of ${PROFILE.firstName}`}
                </p>
              </div>
            </div>

            <div className="biswa-header-actions">
              <button
                type="button"
                className="biswa-icon-action"
                onClick={handleClear}
                aria-label="Clear chat history"
                title="Clear chat"
              >
                <TrashIcon className="icon-xs" />
              </button>
              <button
                type="button"
                className="biswa-icon-action"
                onClick={closeDrawer}
                aria-label="Close chat"
                title="Close (Esc)"
              >
                <CloseIcon className="icon-xs" />
              </button>
            </div>
          </header>

          <div className="biswa-messages" role="log" aria-live="polite">
            {messages.map((msg) => {
              const sourceNote =
                msg.role === "assistant" ? getSourceNote(msg.source) : null;
              const isEmptyStreaming =
                msg.role === "assistant" && !msg.content && isSending;

              return (
                <div
                  key={msg.id}
                  className={`biswa-msg biswa-msg--${msg.role}`}
                >
                  <div className="biswa-bubble">
                    {isEmptyStreaming ? (
                      <div className="biswa-typing-dots" aria-label="Biswa is thinking">
                        <span />
                        <span />
                        <span />
                      </div>
                    ) : (
                      renderMessageContent(msg.content)
                    )}
                    {sourceNote && (
                      <span className="biswa-source-note">{sourceNote}</span>
                    )}
                  </div>

                  {msg.role === "assistant" &&
                    msg.actions &&
                    msg.actions.length > 0 && (
                      <div className="biswa-actions">
                        {msg.actions.map((action, idx) => {
                          if (action.type === "external") {
                            if (!SAFE_EXTERNAL_URL_RE.test(action.href)) {
                              return null;
                            }
                            return (
                              <a
                                key={`${msg.id}-act-${idx}`}
                                href={action.href}
                                target={
                                  action.href.startsWith("mailto:")
                                    ? undefined
                                    : "_blank"
                                }
                                rel={
                                  action.href.startsWith("mailto:")
                                    ? undefined
                                    : "noopener noreferrer"
                                }
                                className="biswa-action-chip"
                              >
                                {action.label}
                                <ArrowUpRightIcon className="icon-xs" />
                              </a>
                            );
                          }
                          return (
                            <button
                              key={`${msg.id}-act-${idx}`}
                              type="button"
                              className="biswa-action-chip"
                              onClick={() => handleAction(action)}
                            >
                              {action.label}
                              <ArrowUpRightIcon className="icon-xs" />
                            </button>
                          );
                        })}
                      </div>
                    )}
                </div>
              );
            })}

            {messages.length === 1 && !isSending && (
              <div className="biswa-starters" aria-label="Suggested questions">
                {STARTER_CHIPS.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    className="biswa-starter-chip"
                    onClick={() => void sendMessage(chip.prompt)}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            )}
            <div ref={listEndRef} />
          </div>

          <form className="biswa-composer" onSubmit={handleSubmit}>
            <div className="biswa-input-row">
              <textarea
                ref={inputRef}
                className="biswa-input"
                rows={1}
                value={input}
                maxLength={MAX_MESSAGE_CHARS}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask Biswa anything..."
                aria-label="Message Biswa"
              />
              <button
                type="submit"
                className="biswa-send-btn"
                disabled={isSending || !input.trim()}
                aria-label="Send message"
              >
                <SendIcon className="icon-xs" />
              </button>
            </div>
            <p className="biswa-privacy-note">
              AI replies · Avoid sharing sensitive details — use Email/WhatsApp for private briefs.
            </p>
          </form>
        </section>
      )}
    </>
  );
}
