import { createServer } from "node:http";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { z } from "zod";
import { PROJECTS, GENERAL_TIPS, estimateTokens, recommend, compactText, formatProject } from "./tools.js";

const text = (t) => ({ content: [{ type: "text", text: t }] });

export function buildServer() {
  const server = new McpServer({ name: "claude-credit-saver", version: "1.0.0" });

  server.registerTool(
    "list_credit_saving_projects",
    {
      title: "List credit-saving projects",
      description: "List the 5 curated open-source projects that reduce Claude token/credit usage, with install steps.",
      inputSchema: {},
      annotations: { readOnlyHint: true },
    },
    async () => text(PROJECTS.map(formatProject).join("\n\n") + "\n\n## General tips\n" + GENERAL_TIPS.map((t) => `- ${t}`).join("\n")),
  );

  server.registerTool(
    "recommend_credit_savers",
    {
      title: "Recommend credit savers",
      description: "Given a description of how you use Claude (e.g. 'Claude Code on a big monorepo, test output is noisy'), recommend which of the curated projects to use first.",
      inputSchema: { situation: z.string().min(3).describe("How you use Claude and where credits seem to go") },
      annotations: { readOnlyHint: true },
    },
    async ({ situation }) => text(recommend(situation).map(formatProject).join("\n\n")),
  );

  server.registerTool(
    "estimate_tokens",
    {
      title: "Estimate tokens",
      description: "Roughly estimate how many tokens a piece of text will use (about 3.75 characters per token). An estimate, not an exact count.",
      inputSchema: { text: z.string().describe("Text to measure") },
      annotations: { readOnlyHint: true },
    },
    async ({ text: t }) => text(JSON.stringify(estimateTokens(t), null, 2)),
  );

  server.registerTool(
    "compact_text",
    {
      title: "Compact logs / output",
      description: "Clean up pasted logs or command output before sending it to Claude: strips colour codes and trailing spaces, collapses repeated lines and blank runs. Returns the compacted text and estimated savings.",
      inputSchema: {
        text: z.string().describe("Log or command output to compact"),
        max_repeats: z.number().int().min(1).max(20).optional().describe("Identical consecutive lines to keep before collapsing (default 2)"),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ text: t, max_repeats }) => {
      const r = compactText(t, { maxRepeats: max_repeats ?? 2 });
      return text(`Estimated tokens: ${r.estimated_tokens_before} → ${r.estimated_tokens_after} (${r.saved_percent}% saved)\n\n${r.text}`);
    },
  );

  return server;
}

const MAX_BODY = 2 * 1024 * 1024;

async function readJson(req) {
  let size = 0;
  const chunks = [];
  for await (const c of req) {
    size += c.length;
    if (size > MAX_BODY) throw Object.assign(new Error("Request body too large"), { status: 413 });
    chunks.push(c);
  }
  const raw = Buffer.concat(chunks).toString("utf8");
  return raw ? JSON.parse(raw) : undefined;
}

export function startHttp(port = Number(process.env.PORT) || 3000) {
  const http = createServer(async (req, res) => {
    const url = new URL(req.url, "http://localhost");
    if (url.pathname === "/" || url.pathname === "/health") {
      res.writeHead(200, { "content-type": "text/plain" }).end("claude-credit-saver MCP server. Connector URL: <this host>/mcp\n");
      return;
    }
    if (url.pathname !== "/mcp") {
      res.writeHead(404).end();
      return;
    }
    if (req.method !== "POST") {
      // Stateless server: no server-initiated streams or sessions to delete.
      res.writeHead(405, { allow: "POST" }).end();
      return;
    }
    try {
      const body = await readJson(req);
      const server = buildServer();
      const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
      res.on("close", () => { transport.close(); server.close(); });
      await server.connect(transport);
      await transport.handleRequest(req, res, body);
    } catch (err) {
      if (!res.headersSent) {
        const status = err.status ?? (err instanceof SyntaxError ? 400 : 500);
        res.writeHead(status, { "content-type": "application/json" }).end(
          JSON.stringify({ jsonrpc: "2.0", error: { code: -32700, message: err.message }, id: null }),
        );
      }
    }
  });
  http.listen(port, () => console.log(`MCP server listening on http://localhost:${port}/mcp`));
  return http;
}

if (import.meta.url === `file://${process.argv[1]}`) startHttp();
