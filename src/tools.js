import { PROJECTS, GENERAL_TIPS } from "./catalog.js";

// Rough estimate: Claude tokenizers average ~3.5-4 characters per token for
// English prose and code. For exact counts use the API's count_tokens endpoint.
export function estimateTokens(text) {
  const chars = text.length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  return { characters: chars, words, estimated_tokens: Math.ceil(chars / 3.75) };
}

// Score each project by how many of its keywords appear in the situation.
export function recommend(situation, limit = 3) {
  const s = situation.toLowerCase();
  const scored = PROJECTS.map((p) => ({
    p,
    score: p.useWhen.reduce((n, k) => n + (s.includes(k) ? 1 : 0), 0),
  })).sort((a, b) => b.score - a.score);
  const hits = scored.filter((x) => x.score > 0).slice(0, limit).map((x) => x.p);
  // Nothing matched: measuring first is always a sensible starting point.
  return hits.length ? hits : [PROJECTS.find((p) => p.id === "ccusage")];
}

// Lossless-ish cleanup of pasted logs/output before sending to Claude.
// Inspired by RTK's approach; deterministic, no model involved.
export function compactText(text, { maxRepeats = 2, stripAnsi = true } = {}) {
  let t = text;
  if (stripAnsi) t = t.replace(/\x1b\[[0-9;?]*[ -\/]*[@-~]/g, "");
  t = t.replace(/\r\n?/g, "\n").replace(/[ \t]+$/gm, "");

  const out = [];
  let prev = null;
  let run = 0;
  const flush = () => {
    if (run > maxRepeats) out.push(`… [previous line repeated ${run - maxRepeats} more times]`);
  };
  for (const line of t.split("\n")) {
    if (line === prev && line !== "") {
      run++;
      if (run <= maxRepeats) out.push(line);
      continue;
    }
    flush();
    prev = line;
    run = 1;
    out.push(line);
  }
  flush();
  let result = out.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  // Never return something longer than what came in.
  if (result.length > text.length) result = text;
  const before = estimateTokens(text).estimated_tokens;
  const after = estimateTokens(result).estimated_tokens;
  return {
    text: result,
    estimated_tokens_before: before,
    estimated_tokens_after: after,
    saved_percent: before ? Math.round((1 - after / before) * 100) : 0,
  };
}

export function formatProject(p) {
  return [
    `## ${p.name} — ${p.category}`,
    p.repo,
    `What: ${p.what}`,
    `Saves: ${p.saves}`,
    "Get started:",
    ...p.install.map((l) => `  ${l}`),
  ].join("\n");
}

export { PROJECTS, GENERAL_TIPS };
