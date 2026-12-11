import { test } from "node:test";
import assert from "node:assert/strict";
import { compactText, recommend, estimateTokens, PROJECTS } from "../src/tools.js";

test("catalog has exactly 5 projects", () => assert.equal(PROJECTS.length, 5));

test("compactText collapses repeated lines and ANSI codes", () => {
  const input = "\x1b[32mok\x1b[0m\n" + "retrying...\n".repeat(10) + "\n\n\n\ndone   ";
  const r = compactText(input);
  assert.match(r.text, /^ok\nretrying\.\.\.\nretrying\.\.\.\n… \[previous line repeated 8 more times\]\n\ndone$/);
  assert.ok(r.saved_percent > 0);
});

test("recommend matches situation keywords", () => {
  assert.equal(recommend("Claude Code test output and logs are noisy")[0].id, "rtk");
  assert.equal(recommend("I paste my codebase into claude.ai chat")[0].id, "repomix");
  assert.equal(recommend("xyz")[0].id, "ccusage");
});

test("estimateTokens", () => assert.equal(estimateTokens("").estimated_tokens, 0));
