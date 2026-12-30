# Faraz Lab — AI Connect & Release-Readiness Hub

**Live Demo:** [https://faraz-aiconnect-demo.vercel.app](https://faraz-aiconnect-demo.vercel.app)

An interactive Next.js App Router application built with **`@tensorpass/aiconnect`** and a **stateless Streamable HTTP MCP server** (`/api/mcp`).

Visitors bring their own AI account (via **AI Wallet** or **OpenRouter** sign-in) — zero server-side LLM API keys required.

## Highlights

- **Official TensorPass SDK integration:** `@tensorpass/aiconnect` + `@tensorpass/aiconnect-react` (`^0.1.30`) with `<AiChatInline />` (dark theme tokens) wired directly to same-origin `/api/mcp`.
- **Two Read-Only MCP Tools (`app/api/mcp/route.ts`):**
  - `search_projects` — filters shipped engineering projects by `category`, `stack`, or free-text `query`.
  - `check_release_readiness` — looks up Release & QA readiness checks by `area` and `severity` (`blocker` / `recommended`).
- **Defense-in-Depth Security:** Shared `GuardPolicy` (`lib/chatPolicy.ts`) enforced in **both** the browser panel and server-side MCP route via `checkToolResult()`, `16 KB` body size cap, `60 req/min` sliding-window rate limit per `x-real-ip`, and `405` on `GET`/`DELETE`.
- **Automated Tests:** Native Node test runner covering tool filters, empty-result handling, rate limiting, and IP extraction.

## Local Development

```bash
npm install
npm run test
npm run typecheck
npm run build
npm run dev
```

Open `http://localhost:3000`.

### Optional Site Key (Free Answers & Explore)

Create a public site key at `https://plan.tensorpass.app/sites` (or run `npx @tensorpass/aiconnect site-key <domain>`), set `NEXT_PUBLIC_TENSORPASS_SITE_KEY=tpk_...` in `.env.local` (or Vercel Environment Variables), and optionally publish `tensorpass-key=tpk_...` at `public/.well-known/tensorpass-site.txt`.
