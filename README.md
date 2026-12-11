# Claude Credit Saver

Five open-source projects that cut Claude token and credit usage, plus a small **MCP server** you can add to Claude as a custom connector.

## The 5 projects

| # | Project | What it fixes | Best for |
|---|---------|---------------|----------|
| 1 | [RTK (Rust Token Killer)](https://github.com/rtk-ai/rtk) | Filters noisy shell output (tests, builds, git) before Claude reads it | Claude Code |
| 2 | [ccusage](https://github.com/ccusage/ccusage) | Shows where your tokens go: by day, session, or 5-hour limit window | Claude Code |
| 3 | [Repomix](https://github.com/yamadashy/repomix) | Packs a repo into one file; `--compress` keeps structure, drops function bodies | Pasting code into claude.ai |
| 4 | [Serena](https://github.com/oraios/serena) | Lets the agent look up symbols instead of reading whole files | Claude Code on large codebases |
| 5 | [LLMLingua](https://github.com/microsoft/LLMLingua) (Microsoft) | Compresses long prompts with a small local model | Your own API apps, RAG |

Savings figures quoted by these projects are their own claims; measure your own with ccusage.

### Quick start

```bash
# 1. See where your credits go
npx ccusage@latest blocks

# 2. Shrink shell output in Claude Code (install from git: `cargo install rtk` is a different crate)
cargo install --git https://github.com/rtk-ai/rtk && rtk init -g

# 3. Pack a repo for a chat, compressed
npx repomix@latest --compress

# 4. Give Claude Code symbol-level code search
claude mcp add serena -- uvx --from git+https://github.com/oraios/serena serena start-mcp-server --context ide-assistant --project "$(pwd)"

# 5. Compress long prompts in a Python app
pip install llmlingua
```

### Habits that save the most
- New conversation per task; long threads resend everything on every message.
- In Claude Code: `/compact` when sessions get long, `/clear` between unrelated tasks, keep `CLAUDE.md` short.
- Use a smaller model for routine work; save the largest for hard problems.
- On the API, use prompt caching for large repeated prefixes.

## Free Claude Code (included as a submodule)

[`free-claude-code/`](https://github.com/Alishahryar1/free-claude-code) is a local proxy that lets Claude Code (and other coding agents) run on **other providers' models**, including free tiers such as NVIDIA NIM, instead of Anthropic's. It also includes RTK and Headroom for token optimization.

It is **not an MCP connector**: it runs on your computer between Claude Code and the model, so it can't be added under Settings → Connectors. When you use it, Claude Code's interface stays the same but the answers come from whichever non-Claude model you pick.

It's linked as a git submodule (its own AGPL-3.0 license applies to it). To get its files after cloning this repo:

```bash
git submodule update --init
```

Install and run it (its own installer, macOS/Linux):

```bash
curl -fsSL "https://raw.githubusercontent.com/Alishahryar1/free-claude-code/main/scripts/install.sh" | sh
fcc-server     # opens the Admin UI: add a provider key (e.g. NVIDIA NIM)
fcc-claude     # starts Claude Code routed through it
```

Windows and full setup instructions are in [its README](https://github.com/Alishahryar1/free-claude-code#quick-start). Provider free tiers and limits are set by each provider and can change.

## The MCP connector

A stateless MCP server (Streamable HTTP, endpoint `/mcp`) with four tools:

| Tool | What it does |
|------|--------------|
| `list_credit_saving_projects` | The catalog above, with install steps |
| `recommend_credit_savers` | Describe how you use Claude; get the 1–3 projects to start with |
| `estimate_tokens` | Rough token estimate for some text (~3.75 chars/token) |
| `compact_text` | Strips colour codes, collapses repeated lines and blank runs in pasted logs |

### Run locally

```bash
npm install
npm start            # http://localhost:3000/mcp
npm test
```

### Deploy, then add it to Claude

Claude connects to custom connectors over the internet, so the server needs a public HTTPS URL. Any Node or Docker host works (a `Dockerfile` is included), e.g. Render, Railway or Fly.io:

1. Create a new web service from this repo. Start command: `npm start` (the host sets `PORT`).
2. Open `https://<your-app>/health` to check it's up.
3. In Claude: **Settings → Connectors → Add custom connector**, and enter `https://<your-app>/mcp`.

The server has no authentication and stores nothing; it only returns static info and processes text you send it. Anyone with the URL can call it, so add auth if that matters to you.

### Use it from Claude Code instead

```bash
claude mcp add --transport http credit-saver https://<your-app>/mcp
# or, running locally:
claude mcp add --transport http credit-saver http://localhost:3000/mcp
```
