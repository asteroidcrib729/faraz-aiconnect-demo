// Stateless Streamable HTTP MCP server served on the same origin at /api/mcp.
// Exposes two read-only tools:
//   1. search_projects         — queries Faraz Hussain's shipped software engineering projects
//   2. check_release_readiness — returns Release & QA readiness checks by area/severity
// Enforces a 60 req/min rate limit, 16 KB body cap, and server-side checkToolResult guard.

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { checkToolResult } from "@tensorpass/aiconnect/guards";
import { z } from "zod";
import {
  CATEGORIES,
  READINESS_AREAS,
  getReadinessChecklist,
  searchProjects,
} from "../../../lib/catalog.ts";
import { chatPolicy } from "../../../lib/chatPolicy.ts";
import { createRateLimit, tooManyRequests, visitorAddress } from "../../../lib/rateLimit.mjs";

const MAX_BODY_BYTES = 16_384;
const READ_ONLY = { readOnlyHint: true, openWorldHint: false };
const rateLimit = createRateLimit({ limit: 60, windowMs: 60_000 });

const asText = (value: string, isError = false) => ({
  content: [{ type: "text" as const, text: value }],
  isError,
});

// Check every payload against the shared GuardPolicy before it leaves the server.
const guarded = (payload: unknown) => {
  const serialized = JSON.stringify(payload);
  return checkToolResult(serialized, chatPolicy).ok
    ? asText(serialized)
    : asText("This result is not available.", true);
};

function createLabServer(): McpServer {
  const server = new McpServer({ name: "faraz-engineering-lab", version: "1.0.0" });

  server.registerTool(
    "search_projects",
    {
      title: "Search shipped engineering projects",
      description:
        "Find Faraz Hussain's shipped projects by category (fullstack, ai, quality, data), technology stack, or free-text query. Pass no arguments to list every project.",
      inputSchema: {
        category: z.enum(CATEGORIES).optional().describe("Optional project category filter."),
        stack: z.string().max(64).optional().describe("Optional tech keyword such as React, Django, Next.js, or MCP."),
        query: z.string().max(120).optional().describe("Optional keyword matching project title, summary, or highlights."),
      },
      annotations: READ_ONLY,
    },
    async ({ category, stack, query }) => guarded(searchProjects({ category, stack, query }))
  );

  server.registerTool(
    "check_release_readiness",
    {
      title: "Check release & QA readiness items",
      description:
        "Look up practical release and quality-engineering checks by area (testing, security, deployment, accessibility, observability) and severity (blocker or recommended).",
      inputSchema: {
        area: z.enum(READINESS_AREAS).optional().describe("Optional engineering discipline."),
        severity: z.enum(["blocker", "recommended"]).optional().describe("Optional severity filter."),
      },
      annotations: READ_ONLY,
    },
    async ({ area, severity }) => guarded(getReadinessChecklist({ area, severity }))
  );

  return server;
}

export async function POST(request: Request): Promise<Response> {
  const allowed = rateLimit(visitorAddress(request.headers, "x-real-ip"));
  if (!allowed.ok) {
    return tooManyRequests(allowed.retryAfterSeconds);
  }

  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    maxRequestBodySize: MAX_BODY_BYTES,
  });
  await createLabServer().connect(transport);
  return transport.handleRequest(request);
}

function methodNotAllowed(): Response {
  return Response.json(
    { error: "Method not allowed" },
    { status: 405, headers: { Allow: "POST" } }
  );
}

export const GET = methodNotAllowed;
export const DELETE = methodNotAllowed;
