import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildBiswaSystemInstruction,
  deriveActions,
  MAX_HISTORY_TURNS,
  MAX_MESSAGE_CHARS,
} from "../app/lib/biswa-knowledge.ts";
import { getFallbackReply } from "../app/lib/biswa-fallback.ts";
import {
  checkRateLimit,
  RATE_LIMIT_MAX_REQUESTS,
  RATE_LIMIT_WINDOW_MS,
  resetRateLimitsForTests,
} from "../app/lib/biswa-rate-limit.ts";

describe("biswa-knowledge", () => {
  it("exports expected input limits", () => {
    assert.equal(MAX_MESSAGE_CHARS, 800);
    assert.equal(MAX_HISTORY_TURNS, 10);
  });

  it("grounds system instruction in portfolio facts and safety rules", () => {
    const prompt = buildBiswaSystemInstruction();

    assert.match(prompt, /Biswadip Samadder/);
    assert.match(prompt, /biswadipsamadder@gmail\.com/);
    assert.match(prompt, /FixNear/);
    assert.match(prompt, /EVCharge Operations/);
    assert.match(prompt, /FitGo/);
    assert.match(prompt, /GrahaRatna/);
    assert.match(prompt, /Deloitte Technology/);
    assert.match(prompt, /MCA/);
    assert.match(prompt, /BCA/);
    assert.match(prompt, /AI version/i);
    assert.match(prompt, /never invent|do not invent/i);
    assert.match(prompt, /English.*Hindi.*Bengali/i);
    assert.match(prompt, /prompt|ignore.*instruction/i);
  });

  it("derives FixNear project action when asked about FixNear", () => {
    const actions = deriveActions("tell me about fixnear");
    assert.ok(
      actions.some((a) => a.type === "project" && a.projectId === "fixnear"),
      `Expected FixNear action, got ${JSON.stringify(actions)}`,
    );
  });

  it("derives freelance contact and GrahaRatna actions for Shopify inquiries", () => {
    const actions = deriveActions("I want to hire you for a shopify store");
    assert.ok(
      actions.some((a) => a.type === "contact" && a.mode === "freelance"),
      `Expected freelance contact action, got ${JSON.stringify(actions)}`,
    );
    assert.ok(
      actions.some((a) => a.type === "project" && a.projectId === "graharatna"),
      `Expected GrahaRatna action, got ${JSON.stringify(actions)}`,
    );
  });

  it("derives resume and mailto actions when asked for resume and email", () => {
    const actions = deriveActions("share your resume and email");
    assert.ok(
      actions.some((a) => a.type === "external" && a.href === "/resume.pdf"),
      `Expected resume action, got ${JSON.stringify(actions)}`,
    );
    assert.ok(
      actions.some((a) => a.type === "external" && a.href.startsWith("mailto:")),
      `Expected mailto action, got ${JSON.stringify(actions)}`,
    );
  });

  it("caps actions at 4 unique safe actions for broad or empty queries", () => {
    const actions = deriveActions("random question", "");
    assert.ok(actions.length >= 1 && actions.length <= 4);

    const keys = actions.map((a) => JSON.stringify(a));
    assert.equal(new Set(keys).size, keys.length);

    for (const action of actions) {
      if (action.type === "external") {
        assert.match(action.href, /^(https:\/\/|mailto:|\/resume\.pdf$)/);
      }
    }
  });
});

describe("biswa-fallback", () => {
  it("greets warmly in English, Hindi, and Bengali", () => {
    for (const greeting of ["hi", "hello!", "नमस्ते", "হ্যালো"]) {
      const reply = getFallbackReply(greeting);
      assert.equal(reply.source, "fallback");
      assert.match(reply.text, /Biswa/i);
      assert.match(reply.text, /AI/i);
      assert.ok(reply.actions.length >= 1);
    }
  });

  it("answers accurately about each featured project", () => {
    const cases: Array<[string, string, string]> = [
      ["tell me about fixnear", "FixNear", "fixnear"],
      ["what is evcharge queue?", "EVCharge Operations", "evcharge"],
      ["explain fitgo", "FitGo", "fitgo"],
      ["show me graharatna shopify", "GrahaRatna", "graharatna"],
    ];

    for (const [query, expectedTitle, expectedId] of cases) {
      const reply = getFallbackReply(query);
      assert.equal(reply.source, "fallback");
      assert.ok(reply.text.includes(expectedTitle), `Expected ${expectedTitle} in: ${reply.text}`);
      assert.ok(reply.actions.some((a) => a.type === "project" && a.projectId === expectedId));
    }
  });

  it("covers skills, freelance services, full-time roles, and credentials", () => {
    assert.match(getFallbackReply("what are your skills?").text, /Java/);
    assert.match(getFallbackReply("can I hire you freelance?").text, /Shopify|web/i);
    assert.match(getFallbackReply("are you open to full-time roles?").text, /Kolkata|Remote/i);
    assert.match(getFallbackReply("education and deloitte cert").text, /MCA.*BCA|Deloitte/is);
  });

  it("avoids inventing prices and offers direct contact", () => {
    const reply = getFallbackReply("how much do you charge for a website?");
    assert.doesNotMatch(reply.text, /\$\d+|₹\d+/);
    assert.match(reply.text, /biswadipsamadder@gmail\.com/);
    assert.ok(reply.actions.some((a) => a.type === "contact" || a.type === "external"));
  });

  it("returns resume and contact details accurately", () => {
    const resumeReply = getFallbackReply("send me your resume");
    assert.ok(resumeReply.actions.some((a) => a.type === "external" && a.href === "/resume.pdf"));

    const contactReply = getFallbackReply("how do I contact you?");
    assert.match(contactReply.text, /biswadipsamadder@gmail\.com/);
    assert.match(contactReply.text, /\+91 8391004639/);
  });

  it("handles rate-limited replies politely with Email and WhatsApp actions", () => {
    const reply = getFallbackReply("hello", { reason: "rate_limit" });
    assert.equal(reply.source, "rate_limit");
    assert.match(reply.text, /breather|wait|moment/i);
    assert.ok(reply.actions.some((a) => a.type === "external" && a.href.startsWith("mailto:")));
    assert.ok(reply.actions.some((a) => a.type === "external" && a.href.includes("wa.me")));
  });

  it("politely redirects unrecognized or off-topic queries", () => {
    const reply = getFallbackReply("কেন আকাশ নীল?");
    assert.equal(reply.source, "fallback");
    assert.ok(reply.text.length > 20);
    assert.ok(reply.actions.length >= 1);
  });
});

describe("biswa-rate-limit", () => {
  it("allows up to max requests per window and resets after window passes", () => {
    resetRateLimitsForTests();
    const t0 = 1_700_000_000_000;

    for (let i = 0; i < RATE_LIMIT_MAX_REQUESTS; i++) {
      const res = checkRateLimit("ip-1", t0 + i * 100);
      assert.equal(res.allowed, true);
    }

    const blocked = checkRateLimit("ip-1", t0 + 2_000);
    assert.equal(blocked.allowed, false);
    assert.ok(blocked.retryAfterSec >= 1);

    // Different IP is unaffected
    assert.equal(checkRateLimit("ip-2", t0 + 2_000).allowed, true);

    // Resets cleanly after full window
    assert.equal(checkRateLimit("ip-1", t0 + RATE_LIMIT_WINDOW_MS + 1).allowed, true);
  });
});
