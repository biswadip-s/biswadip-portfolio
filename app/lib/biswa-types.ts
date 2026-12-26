import type { ProjectId } from "../data/portfolio.ts";

export type ChatRole = "user" | "assistant";

export type BiswaMood = "idle" | "thinking" | "talking" | "happy";

export type ChatSource = "ai" | "fallback" | "rate_limit";

export type PortfolioSectionId =
  | "about"
  | "services"
  | "work"
  | "skills"
  | "education"
  | "contact";

export type ChatAction =
  | { type: "project"; projectId: ProjectId; label: string }
  | { type: "section"; sectionId: PortfolioSectionId; label: string }
  | {
      type: "contact";
      mode: "freelance" | "fulltime";
      context: string;
      label: string;
    }
  | { type: "external"; href: string; label: string };

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  source?: ChatSource;
  actions?: ChatAction[];
}

export type ChatStreamEvent =
  | { type: "meta"; source: ChatSource; actions: ChatAction[] }
  | { type: "delta"; text: string }
  | { type: "done" };

export interface ApiChatMessage {
  role: ChatRole;
  content: string;
}

export interface ChatRequestBody {
  messages: ApiChatMessage[];
}
