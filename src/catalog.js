// The 5 projects this connector recommends. Each was checked against its
// official source (package registry or the project's own README) in Dec 2026.
// Savings figures are the projects' own claims, not independently verified.

export const PROJECTS = [
  {
    id: "rtk",
    name: "RTK (Rust Token Killer)",
    repo: "https://github.com/rtk-ai/rtk",
    license: "Apache-2.0",
    category: "Shrink tool output",
    what: "A CLI proxy that filters and compacts shell command output (git, tests, builds, ls) before your agent reads it.",
    saves: "Project claims up to ~90% less bash output sent to the model.",
    install: [
      "cargo install --git https://github.com/rtk-ai/rtk   # NOT `cargo install rtk` (different crate)",
      "rtk init -g        # adds a Claude Code hook that routes bash calls through rtk",
      "rtk gain           # shows how many tokens it has saved",
    ],
    useWhen: ["claude code", "bash", "shell", "terminal", "test output", "logs", "build", "git", "command output", "noisy"],
  },
  {
    id: "ccusage",
    name: "ccusage",
    repo: "https://github.com/ccusage/ccusage",
    license: "MIT",
    category: "Measure usage",
    what: "Reads Claude Code's local usage logs and reports tokens and estimated cost by day, month, session or 5-hour billing block. Runs entirely on your machine.",
    saves: "Doesn't cut tokens itself; shows where they go so you know what to fix first.",
    install: [
      "npx ccusage@latest            # daily report",
      "npx ccusage@latest blocks     # 5-hour usage-limit windows",
      "npx ccusage@latest session    # per-conversation breakdown",
    ],
    useWhen: ["track", "measure", "how much", "usage", "limit", "cost", "spend", "report", "which session", "billing", "monitor"],
  },
  {
    id: "repomix",
    name: "Repomix",
    repo: "https://github.com/yamadashy/repomix",
    license: "MIT",
    category: "Pack code context",
    what: "Packs a repository into one AI-friendly file with token counts per file. Its --compress mode keeps signatures and structure and drops function bodies.",
    saves: "Lets you paste a whole codebase into a chat in far fewer tokens, and spot the biggest files before you do.",
    install: [
      "npx repomix@latest --compress            # pack current folder, compressed",
      "npx repomix@latest --include \"src/**\"    # only what you need",
      "npx repomix@latest --mcp                 # or run it as an MCP server",
    ],
    useWhen: ["paste code", "codebase", "repository", "repo", "upload", "claude.ai", "chat", "context", "share code", "project files"],
  },
  {
    id: "serena",
    name: "Serena",
    repo: "https://github.com/oraios/serena",
    license: "MIT",
    category: "Read less code",
    what: "An MCP server that gives the agent IDE-like symbol search and editing (find a function, its references) via language servers, instead of reading whole files.",
    saves: "Agent reads the symbols it needs rather than entire files, which cuts context on large codebases.",
    install: [
      "uvx --from git+https://github.com/oraios/serena serena start-mcp-server --help",
      "claude mcp add serena -- uvx --from git+https://github.com/oraios/serena serena start-mcp-server --context ide-assistant --project $(pwd)",
    ],
    useWhen: ["large codebase", "big repo", "reading files", "navigate", "symbols", "refactor", "find function", "agent", "coding", "monorepo"],
  },
  {
    id: "llmlingua",
    name: "LLMLingua (Microsoft)",
    repo: "https://github.com/microsoft/LLMLingua",
    license: "MIT",
    category: "Compress prompts (API)",
    what: "Uses a small local model to drop low-information tokens from long prompts before they're sent. Includes LLMLingua-2 and LongLLMLingua for RAG.",
    saves: "Research reports up to 20x compression with small quality loss; best for long documents and RAG prompts in your own API apps.",
    install: [
      "pip install llmlingua",
      "from llmlingua import PromptCompressor",
      "PromptCompressor(model_name=\"microsoft/llmlingua-2-xlm-roberta-large-meetingbank\", use_llmlingua2=True).compress_prompt(text, rate=0.33)",
    ],
    useWhen: ["api", "rag", "retrieval", "long document", "prompt", "python", "app", "pipeline", "compress", "summaries"],
  },
];

export const GENERAL_TIPS = [
  "Start a new conversation per task; long threads resend all earlier context on every message.",
  "In Claude Code, use /compact when a session gets long and /clear between unrelated tasks.",
  "Keep CLAUDE.md short; it is loaded into every session.",
  "Use a smaller model for simple work (e.g. Haiku or Sonnet for routine edits) and save the largest model for hard problems.",
  "On the API, use prompt caching for large repeated prefixes (system prompts, documents).",
];
