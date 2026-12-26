import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildBiswaSystemInstruction,
  deriveActions,
  MAX_HISTORY_TURNS,
  MAX_MESSAGE_CHARS,
} from "../app/lib/biswa-knowledge.ts";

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
