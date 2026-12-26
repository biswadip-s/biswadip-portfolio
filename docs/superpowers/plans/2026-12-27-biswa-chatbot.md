# Biswa Animated Anime AI Chatbot Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build **Biswa**, an animated anime-style "AI me" portfolio chatbot powered by the Gemini API (`/api/chat`) with automatic local fallback, grounded strictly in `app/data/portfolio.ts`, styled in the portfolio's warm alabaster and forest emerald design system.

**Architecture:** Shared pure TypeScript modules under `app/lib/` handle types, portfolio grounding/action derivation, deterministic fallback matching, and per-instance rate limiting. A Next.js App Router `POST /api/chat` route streams NDJSON events from `@google/genai` (`ai.interactions.create`) and transparently falls back to `biswa-fallback.ts` whenever `GEMINI_API_KEY` is missing, rate-limited, timed out, or fails upstream. On the client, `<BiswaAvatar />` renders a generated anime likeness of Biswadip with CSS mood animations, and `<BiswaChat />` connects to `PortfolioClient`'s existing modal and contact-form handlers.

**Tech Stack:** Next.js `16.3.4` (App Router), React `19.2.8`, TypeScript `5`, Tailwind CSS `4`, `@google/genai`, Node.js `24` built-in test runner (`node --test`), `image-generator` subagent for `public/biswa-avatar.png`.

**Spec:** `docs/superpowers/specs/2026-12-27-biswa-chatbot-design.md`

## Global Constraints

- Next.js `16.3.4`, React `19.2.8`, TypeScript `5` (`strict: true`); read relevant docs under `node_modules/next/dist/docs/` before writing Next.js route/API code (`AGENTS.md`).
- Ground all facts strictly in `app/data/portfolio.ts` — never invent projects, metrics, clients, employers, degrees, certifications, or fixed prices.
- Design tokens from `app/globals.css`: `--bg` (`#f7f4ee`), `--surface` (`#ffffff`), `--text-strong` (`#141413`), `--accent` (`#164a3e`), `--warm` (`#a64b2a`), `--ease`. All `em`/`i` are globally upright.
- No `dangerouslySetInnerHTML` for assistant replies; no API keys exposed in client code; keep `.env*` gitignored.
- Do not overlap `.top-fab` (`right: 22px; bottom: 22px; width: 44px; height: 44px`).
- Support `prefers-reduced-motion: reduce`, `Escape` closing with focus return, ARIA labels, and `16px` mobile input font size.
- UI chrome stays in English; live Gemini replies mirror English, Hindi, or Bengali; fallback handles English plus core Hindi/Bengali greetings and contact triggers.
- Generated anime portrait (`public/biswa-avatar.png`) requires visual likeness approval from Biswadip before treating the build as final.
- Use **zero** new test framework dependencies (run unit tests with `node --test`).

## Review Focus

1. **Malformed or abusive `/api/chat` payloads** (empty `messages`, non-array JSON, invalid role like `"system"`, >800 char message, >10 history turns) — must return `400` or cleanly clamp/sanitize without crashing or leaking stack traces.
2. **Missing/invalid `GEMINI_API_KEY` or upstream timeout/error** — must transparently return a valid `200` NDJSON stream with `source: "fallback"`, helpful copy, and valid action chips (never a blank bubble or `500` HTML error page).
3. **XSS or HTML/script injection in model or fallback output** (e.g., `<script>alert(1)</script>` or `[x](javascript:...)`) — must render strictly as inert text in React with no dangerous links.
4. **Hitting per-IP rate limit (`429`)** — must return a friendly fallback payload with direct Email/WhatsApp actions and a muted breather note, never locking the chat input permanently.
5. **Broken/overlapping layout & scroll on mobile (`375px`) and desktop when `.top-fab` becomes visible** — Biswa launcher must clear `.top-fab` smoothly, composer must stay reachable above mobile safe-area inset, and closing with `Escape` must restore focus to the launcher.

---

### Task 1: Generate & Approve Anime Biswa Avatar

**Files:**
- Create: `public/biswa-avatar.png` (from `public/profile.jpg`)

**Interfaces:**
- Produces: static asset `/biswa-avatar.png` (square bust portrait, clean warm-alabaster background `#f7f4ee`, matching navy blazer, crisp white shirt, short beard, dark wavy hair, warm friendly smile).

- [ ] **Step 1: Generate the anime-style portrait using the `image-generator` subagent**
  Prompt the subagent to create a clean, friendly modern anime-style bust portrait based on `c:\Users\biswa\my-portfolio\public\profile.jpg`: South Asian male developer, dark wavy hair, trimmed beard, warm smile, navy blue blazer over crisp white collared shirt, soft clean warm alabaster `#f7f4ee` background with subtle deep forest emerald `#164a3e` rim/accent lighting, crisp cel-shaded linework, centered head-and-shoulders framing with generous margin for circular avatar cropping, no text or watermarks. Save to `c:\Users\biswa\my-portfolio\public\biswa-avatar.png`.

- [ ] **Step 2: Visually inspect the generated image**
  Open `public/biswa-avatar.png` with `read_file` to verify clean framing, likeness, palette match, and absence of artifacts or text.

- [ ] **Step 3: Show avatar to Biswadip for likeness sign-off**
  Share the image/path and confirm it feels like him (regenerate once if he asks for tweaks; if image generation fails, note monogram fallback continues cleanly).

- [ ] **Step 4: Commit approved avatar asset**
  ```bash
  git add public/biswa-avatar.png
  git commit -m "feat: add anime-style Biswa avatar portrait"
  ```

---

### Task 2: Core Types, Portfolio Knowledge Grounding & Action Derivation

**Files:**
- Create: `app/lib/biswa-types.ts`
- Create: `app/lib/biswa-knowledge.ts`
- Test: `tests/biswa.test.ts`

**Interfaces:**
- Produces (`app/lib/biswa-types.ts`):
  - `export type ChatRole = "user" | "assistant";`
  - `export type BiswaMood = "idle" | "thinking" | "talking" | "happy";`
  - `export type ChatSource = "ai" | "fallback" | "rate_limit";`
  - `export interface ChatMessage { id: string; role: ChatRole; content: string; source?: ChatSource; actions?: ChatAction[]; }`
  - `export type ChatAction = { type: "project"; projectId: ProjectId; label: string } | { type: "section"; sectionId: "about" | "services" | "work" | "skills" | "education" | "contact"; label: string } | { type: "contact"; mode: "freelance" | "fulltime"; context: string; label: string } | { type: "external"; href: string; label: string };`
  - `export type ChatStreamEvent = { type: "meta"; source: ChatSource; actions: ChatAction[] } | { type: "delta"; text: string } | { type: "done" };`
  - `export interface ApiChatMessage { role: ChatRole; content: string; }`
  - `export interface ChatRequestBody { messages: ApiChatMessage[]; }`
- Produces (`app/lib/biswa-knowledge.ts`):
  - `export const MAX_MESSAGE_CHARS = 800;`
  - `export const MAX_HISTORY_TURNS = 10;`
  - `export function buildBiswaSystemInstruction(): string`
  - `export function deriveActions(userText: string, replyText?: string): ChatAction[]` (returns up to 4 deduplicated, strictly valid actions derived from `PROJECTS` and `PROFILE`)

- [ ] **Step 1: Write failing tests for knowledge grounding and action derivation in `tests/biswa.test.ts`**
  Cover:
  - `buildBiswaSystemInstruction()` includes `PROFILE.name`, `PROFILE.email`, all 4 project titles (`FixNear`, `EVCharge Operations`, `FitGo`, `GrahaRatna`), `Deloitte Technology`, `MCA`, `BCA`, honesty rule (AI version of Biswadip), no-hallucination rule, language mirroring (English/Hindi/Bengali), and prompt-injection hygiene.
  - `deriveActions("tell me about fixnear")` includes `{ type: "project", projectId: "fixnear", ... }`.
  - `deriveActions("I want to hire you for a shopify store")` includes `{ type: "contact", mode: "freelance", ... }` and `{ type: "project", projectId: "graharatna", ... }`.
  - `deriveActions("share your resume and email")` includes resume `/resume.pdf` external action and `mailto:` external action.
  - `deriveActions("random question", "")` returns valid actions capped at `<= 4` with no duplicate keys and only `https:`, `mailto:`, or `/resume.pdf` external URLs.

- [ ] **Step 2: Run test to verify it fails**
  Run: `node --test tests/biswa.test.ts`
  Expected: FAIL (`Cannot find module` for `app/lib/biswa-knowledge.ts`).

- [ ] **Step 3: Implement `app/lib/biswa-types.ts` and `app/lib/biswa-knowledge.ts`**
  Use relative imports (`../data/portfolio.ts` or compatible `.ts`/extensionless import verified under Node 24 + Next.js bundler — note: check `allowImportingTsExtensions` or use `.ts` resolution cleanly via tsconfig/test runner so both `next build` and `node --test` pass without warnings). `deriveActions` matches lowercased user + reply text against projects, services, skills, education, resume, and contact triggers (plus core Hindi/Bengali contact greetings like `संपर्क`, `যোগাযোগ`, `হ্যালো`, `नमस्ते`).

- [ ] **Step 4: Run tests to verify they pass**
  Run: `node --test tests/biswa.test.ts`
  Expected: PASS.

- [ ] **Step 5: Commit**
  ```bash
  git add app/lib/biswa-types.ts app/lib/biswa-knowledge.ts tests/biswa.test.ts
  git commit -m "feat: add Biswa chat types, portfolio grounding, and action derivation"
  ```

---

### Task 3: Deterministic Smart Fallback Matcher & Per-Instance Rate Limiter

**Files:**
- Create: `app/lib/biswa-fallback.ts`
- Create: `app/lib/biswa-rate-limit.ts`
- Modify: `tests/biswa.test.ts`

**Interfaces:**
- Consumes: `ChatAction`, `ChatSource` from `app/lib/biswa-types`, `deriveActions` from `app/lib/biswa-knowledge`, portfolio data from `app/data/portfolio`.
- Produces (`app/lib/biswa-fallback.ts`):
  - `export interface FallbackReply { text: string; actions: ChatAction[]; source: ChatSource; }`
  - `export function getFallbackReply(userMessage: string, options?: { reason?: "fallback" | "rate_limit" }): FallbackReply`
- Produces (`app/lib/biswa-rate-limit.ts`):
  - `export const RATE_LIMIT_WINDOW_MS = 60_000;`
  - `export const RATE_LIMIT_MAX_REQUESTS = 15;`
  - `export function checkRateLimit(key: string, now?: number): { allowed: boolean; retryAfterSec: number }`
  - `export function resetRateLimitsForTests(): void`

- [ ] **Step 1: Add failing tests for fallback intents and rate limiting in `tests/biswa.test.ts`**
  Cover:
  - Greetings (`"hi"`, `"hello"`, `"नमस्ते"`, `"হ্যালো"`) return warm intro naming Biswa (AI version of Biswadip).
  - Individual project queries (`"fixnear"`, `"evcharge"`, `"fitgo"`, `"graharatna"`) mention accurate summary/stack from `portfolio.ts` and include matching project action chip.
  - Skills, freelance services, full-time/recruiter snapshot, education/Deloitte cert, pricing/quote (honest: no fixed price invented, offers Email/WhatsApp/contact form), resume, and contact intents all return grounded answers.
  - Off-topic / unknown query (including unrecognized non-English text) politely redirects with project + contact action chips.
  - `options: { reason: "rate_limit" }` mentions live AI is taking a brief breather and includes Email + WhatsApp actions.
  - `checkRateLimit("ip-1", t)`: allows first 15 requests in 60s window, blocks 16th with `retryAfterSec > 0`, allows again after `t + 60_001`.

- [ ] **Step 2: Run test to verify it fails**
  Run: `node --test tests/biswa.test.ts`
  Expected: FAIL (`Cannot find module`).

- [ ] **Step 3: Implement `app/lib/biswa-fallback.ts` and `app/lib/biswa-rate-limit.ts`**
  Score intents deterministically using regex/keyword rules over `portfolio.ts` facts (never duplicating project text that already exists in `portfolio.ts`). Rate limiter stores timestamps per key in an in-memory `Map<string, number[]>`, pruning stale entries so memory stays bounded.

- [ ] **Step 4: Run tests to verify they pass**
  Run: `node --test tests/biswa.test.ts`
  Expected: PASS.

- [ ] **Step 5: Commit**
  ```bash
  git add app/lib/biswa-fallback.ts app/lib/biswa-rate-limit.ts tests/biswa.test.ts
  git commit -m "feat: add Biswa smart fallback matcher and rate limiter"
  ```

---

### Task 4: Install `@google/genai`, Add `/api/chat` Streaming Route & `.env.example`

**Files:**
- Modify: `package.json`, `package-lock.json`
- Create: `.env.example`
- Create: `app/api/chat/route.ts`
- Modify: `tests/biswa.test.ts`

**Interfaces:**
- Consumes: `buildBiswaSystemInstruction`, `deriveActions`, `MAX_HISTORY_TURNS`, `MAX_MESSAGE_CHARS` from `app/lib/biswa-knowledge`; `getFallbackReply` from `app/lib/biswa-fallback`; `checkRateLimit` from `app/lib/biswa-rate-limit`; `ChatStreamEvent`, `ApiChatMessage` from `app/lib/biswa-types`.
- Produces: `POST(request: Request): Promise<Response>` returning:
  - `400` JSON `{ error: string }` on malformed JSON / missing `messages` / empty sanitized user message / invalid role
  - `429` NDJSON (`application/x-ndjson; charset=utf-8`) with `Retry-After` header streaming `meta` (`source: "rate_limit"` with Email/WhatsApp actions) -> `delta` -> `done` when the per-IP rate limit is exceeded, so API callers get accurate `429` status while the chat client parses the same friendly NDJSON format cleanly.
  - `200` NDJSON (`application/x-ndjson; charset=utf-8`) streaming `meta` -> `delta` (one or more) -> `done` for live Gemini replies and automatic fallback replies.
  - Export `validateAndSanitizeMessages(body: unknown): ApiChatMessage[] | null` for direct unit testing.

- [ ] **Step 1: Read Next.js 16 Route Handler docs and install `@google/genai`**
  Check `node_modules/next/dist/docs/` for Route Handlers (`route.ts`) conventions. Install `@google/genai`:
  Run: `npm install @google/genai` (in `c:\Users\biswa\my-portfolio`).
  Confirm installed version and verify `ai.interactions.create({ model, input, system_instruction, stream: true })` types in `node_modules/@google/genai`.

- [ ] **Step 2: Write failing tests for payload validation, missing-key fallback, and `429` rate-limit handling in `tests/biswa.test.ts`**
  Cover:
  - `validateAndSanitizeMessages` rejects `null`, `{}`, `{ messages: [] }`, `{ messages: [{ role: "system", content: "hack" }] }`, and whitespace-only latest user message.
  - `validateAndSanitizeMessages` trims content, clamps messages to `800` chars, and keeps only the last `10` turns ending with a `user` message.
  - `POST /api/chat` with `GEMINI_API_KEY` unset returns `200` NDJSON containing `meta` (`source: "fallback"`), non-empty `delta`, and `done`.
  - `POST /api/chat` on the 16th request from the same `x-forwarded-for` IP returns `429` with `Retry-After` header and NDJSON `meta` (`source: "rate_limit"`), friendly `delta` with email/WhatsApp mention, and `done`.

- [ ] **Step 3: Run test to verify it fails**
  Run: `node --test tests/biswa.test.ts`
  Expected: FAIL (`Cannot find module 'app/api/chat/route.ts'`).

- [ ] **Step 4: Implement `app/api/chat/route.ts` and `.env.example`**
  - `export const runtime = "nodejs";`
  - Default model: `process.env.GEMINI_MODEL || "gemini-3.5-flash-lite"` (confirm model ID is supported by installed `@google/genai` docs).
  - Format conversation history safely into `input` for `ai.interactions.create`, pass `system_instruction: buildBiswaSystemInstruction()`, `stream: true`, `store: false`, and guard with an `AbortController` timeout (e.g., `15_000ms`).
  - If `GEMINI_API_KEY` is missing, upstream throws, times out, or produces zero text before finishing, emit the `getFallbackReply(lastUserMessage)` NDJSON events cleanly (`source: "fallback"`).
  - Derive deterministic `actions` with `deriveActions(lastUserMessage, accumulatedText)`.
  - `.env.example`:
    ```env
    GEMINI_API_KEY=
    # Optional override (defaults to gemini-3.5-flash-lite)
    # GEMINI_MODEL=gemini-3.5-flash-lite
    ```

- [ ] **Step 5: Run tests to verify they pass**
  Run: `node --test tests/biswa.test.ts`
  Expected: PASS.

- [ ] **Step 6: Commit**
  ```bash
  git add package.json package-lock.json .env.example app/api/chat/route.ts tests/biswa.test.ts
  git commit -m "feat: add streaming Gemini /api/chat route with automatic fallback"
  ```

---

### Task 5: Icons, Animated Anime Avatar (`BiswaAvatar`) & Chat Drawer (`BiswaChat`)

**Files:**
- Modify: `app/components/Icons.tsx`
- Create: `app/components/BiswaAvatar.tsx`
- Create: `app/components/BiswaChat.tsx`
- Modify: `app/components/PortfolioClient.tsx`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: `BiswaMood`, `ChatAction`, `ChatMessage`, `ChatSource`, `ChatStreamEvent` from `app/lib/biswa-types`; `PROFILE` from `app/data/portfolio`; `/biswa-avatar.png` from `public/biswa-avatar.png`.
- Produces (`app/components/Icons.tsx`): `SendIcon`, `ChatBubbleIcon`, `TrashIcon` (matching existing `IconProps` signature).
- Produces (`app/components/BiswaAvatar.tsx`):
  - `export function BiswaAvatar({ mood, size = "md", showWave = false }: { mood: BiswaMood; size?: "sm" | "md" | "lg"; showWave?: boolean })`
  - Uses `next/image` with `/biswa-avatar.png` and graceful `BS` monogram fallback on `onError`.
  - Applies `is-idle`, `is-thinking`, `is-talking`, `is-happy` state classes for breathing float, thinking tilt + dots, talking bounce + emerald aura ring, happy pop + sparkle accent, and brief wave badge when `showWave` is true.
- Produces (`app/components/BiswaChat.tsx`):
  - `export function BiswaChat({ showTopButton, onOpenProject, onJumpToContact }: { showTopButton: boolean; onOpenProject: (projectId: ProjectId) => void; onJumpToContact: (mode: "freelance" | "fulltime", context: string) => void; })`
  - Manages open state, session-dismissed nudge pill (*"Hi! I'm Biswa — ask me anything"*), `sessionStorage` chat persistence (optional try/catch for private browsing), starter chips (`Projects`, `Skills`, `Hire me`, `Resume`, `Contact`), NDJSON stream reader with safe React text/line/bullet rendering (zero `dangerouslySetInnerHTML`), `AbortController` cancel on clear/unmount, `Escape` closing with focus return to launcher, privacy footer (*"AI replies · Avoid sharing sensitive details — use Email/WhatsApp for private briefs."*), and muted fallback/rate-limit note when `source !== "ai"`.
  - Only allows `https://`, `mailto:`, and `/resume.pdf` external links (`rel="noopener noreferrer"`).

- [ ] **Step 1: Add `SendIcon`, `ChatBubbleIcon`, and `TrashIcon` to `app/components/Icons.tsx`**
  Match the existing stroke width (`1.8`–`2`), `viewBox="0 0 24 24"`, and `aria-hidden="true"`.

- [ ] **Step 2: Create `app/components/BiswaAvatar.tsx`**
  Render circular anime portrait with crisp emerald ring, fallback monogram if image fails to load, and mood overlays (thinking dots, wave badge, sparkle).

- [ ] **Step 3: Create `app/components/BiswaChat.tsx`**
  Implement launcher button, dismissible nudge pill, accessible drawer (`role="dialog"`, `aria-label="Chat with Biswa"`), auto-scrolling message list (`overscroll-behavior: contain`), starter chips, contextual action chips, safe text rendering, and composer (`16px` font on mobile, `Enter` to send, `maxLength={800}`).

- [ ] **Step 4: Wire `<BiswaChat />` inside `app/components/PortfolioClient.tsx`**
  Pass:
  - `showTopButton={showTopButton}`
  - `onOpenProject={(id) => { const p = PROJECTS.find((item) => item.id === id); if (p) setSelectedProject(p); }}`
  - `onJumpToContact={(mode, context) => jumpToContact(mode, context)}`

- [ ] **Step 5: Add `.biswa-*` styles and responsive rules to `app/globals.css`**
  - Keep Biswa launcher neatly positioned so it clears `.top-fab` (`right: 22px; bottom: 22px; width: 44px; height: 44px`) — e.g., Biswa at `right: 22px; bottom: 22px` when `.top-fab` is hidden, shifting cleanly left to `right: 78px` (or stacking smoothly above at `bottom: 78px`) when `.top-fab` is visible, with matching desktop and mobile spacing.
  - Drawer uses `var(--bg)`, `var(--surface)`, `var(--accent)`, `var(--border-strong)`, `var(--shadow-lg)`, `var(--radius-lg)`, and `var(--ease)`.
  - Mobile (`≤ 640px`): clean full-width bottom sheet respecting `env(safe-area-inset-bottom)`.
  - `prefers-reduced-motion: reduce`: disable continuous float/bounce/pulse animations while preserving clear static state indicators.

- [ ] **Step 6: Verify lint, type-check, unit tests, and production build**
  Run: `node --test tests/biswa.test.ts` and `npm run lint` and `npm run build`
  Expected: All PASS with zero errors.

- [ ] **Step 7: Commit**
  ```bash
  git add app/components/Icons.tsx app/components/BiswaAvatar.tsx app/components/BiswaChat.tsx app/components/PortfolioClient.tsx app/globals.css
  git commit -m "feat: add animated anime Biswa avatar and portfolio chat widget"
  ```

---

### Task 6: Final End-to-End Verification & Visual QA

**Files:**
- Review: `git status`, `git diff`, all created files

- [ ] **Step 1: Verify live behavior in dev/production server**
  Start the app, verify `/api/chat` responds cleanly without `GEMINI_API_KEY` (fallback stream works), test opening/closing Biswa with mouse & `Escape`, clicking starter chips and a project action chip (`Open FixNear case study`), sending a message with HTML/script characters to confirm inert text rendering, checking `.top-fab` spacing on scroll, and confirming mobile (`375px`) layout and composer accessibility.

- [ ] **Step 2: Run full test/build verification**
  Run: `node --test tests/biswa.test.ts; npm run lint; npm run build`
  Expected: All PASS cleanly.

- [ ] **Step 3: Report setup instructions for live AI mode**
  Provide clear instructions to add `GEMINI_API_KEY` in `.env.local` (for local dev) and Vercel Environment Variables (plus setting a quota/spend cap in Google AI Studio).
