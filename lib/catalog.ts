export type ProjectCategory = "fullstack" | "ai" | "quality" | "data";

export interface EngineeringProject {
  id: string;
  name: string;
  category: ProjectCategory;
  stack: string[];
  summary: string;
  highlights: string[];
  liveUrl?: string;
  repoUrl?: string;
  testSummary: string;
}

export type ReadinessArea =
  | "testing"
  | "security"
  | "deployment"
  | "accessibility"
  | "observability";

export interface ReadinessItem {
  area: ReadinessArea;
  title: string;
  check: string;
  whyItMatters: string;
  severity: "blocker" | "recommended";
}

export const CATEGORIES: readonly ProjectCategory[] = [
  "fullstack",
  "ai",
  "quality",
  "data",
];

export const READINESS_AREAS: readonly ReadinessArea[] = [
  "testing",
  "security",
  "deployment",
  "accessibility",
  "observability",
];

export const PROJECTS: EngineeringProject[] = [
  {
    id: "spotter-weather-routing",
    name: "Spotter Weather-Aware Truck Routing",
    category: "fullstack",
    stack: ["React", "TypeScript", "MapLibre GL", "Django", "DRF", "pytest", "Vercel Services"],
    summary:
      "Mono-deployed React + Django web app helping truck drivers pick the safest route using ETA-matched weather forecasts, load-weight rules, and a 0–48h WebGL corridor heatmap.",
    highlights: [
      "Guarantees 3 distinct real drivable routes via OSRM alternatives=3 + perpendicular detour fallback",
      "Continuous gap-free wind/rain/snow thresholds with >30,000 lb and >40,000 lb escalation rules",
      "Raw 35x49 corridor weather matrix enables zero re-fetch 60fps heatmap scrubbing",
    ],
    liveUrl: "https://spotter-weather-routing-gold.vercel.app",
    repoUrl: "https://github.com/asteroidcrib729/spotter-weather-routing",
    testSummary: "48/48 pytest unit & API tests passing in 1.14s",
  },
  {
    id: "ajaia-docs",
    name: "AjaiaDocs Collaborative Document Editor",
    category: "ai",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Tiptap", "Prisma", "PostgreSQL", "Vitest"],
    summary:
      "Full-stack document platform with rich-text editing, autosave, .txt/.md/.docx import, sanitized HTML rendering, Markdown/HTML/Print-PDF export, and Owner/Editor/Viewer RBAC.",
    highlights: [
      "Zero-dependency allowlist HTML sanitizer built after diagnosing a serverless ESM/CJS mismatch",
      "scrypt + HMAC-SHA256 HttpOnly cookie authentication with strict 403 viewer enforcement",
      "Live Prisma Postgres backend with idempotent seeding and public reviewer demo accounts",
    ],
    liveUrl: "https://ajaia-docs-theta-ten.vercel.app",
    repoUrl: "https://github.com/asteroidcrib729/ajaia-docs",
    testSummary: "10/10 Vitest unit tests + live E2E RBAC & import checks",
  },
  {
    id: "faraz-aiconnect-demo",
    name: "Faraz Lab — AI Connect & MCP Assistant",
    category: "ai",
    stack: ["Next.js", "React", "TypeScript", "@tensorpass/aiconnect", "MCP", "Zod", "Tailwind CSS"],
    summary:
      "Bring-your-own-AI interactive engineering hub powered by TensorPass AI Connect and a stateless Streamable HTTP MCP server with shared browser/server guard policies.",
    highlights: [
      "Zero server-side LLM API keys required — answers run on each visitor's connected AI account",
      "Stateless /api/mcp endpoint with rate limiting, 16 KB body cap, and output guard checks",
      "Dual tools covering both shipped project lookup and Release & QA readiness audits",
    ],
    repoUrl: "https://github.com/asteroidcrib729/faraz-aiconnect-demo",
    testSummary: "Node native test suite covering tools, guards, and rate limiter",
  },
  {
    id: "zenera-release-pipeline",
    name: "Release Pipeline & QA Automation Audit",
    category: "quality",
    stack: ["GitHub Actions", "CI/CD", "Release Engineering", "Markdown", "Playwright"],
    summary:
      "Structured release-pipeline documentation and automated quality-gate workflow recommendations focused on repeatable deployments, clear rollback paths, and PR hygiene.",
    highlights: [
      "Mapped build, test, preview, and production promotion gates clearly for contributors",
      "Addressed automated review feedback cleanly with minimal, focused diffs",
    ],
    testSummary: "PR checklist & review-gate verification",
  },
  {
    id: "milliman-data-case-study",
    name: "Healthcare Data Engineering Case Study",
    category: "data",
    stack: ["Python", "SQL", "ETL", "Data Quality", "Documentation"],
    summary:
      "Industry-standard pipeline architecture and verification package addressing healthcare data ingestion, validation gates, and auditable assumptions with APA 7 references.",
    highlights: [
      "Separated empirical benchmarks from pilot assumptions transparently",
      "Included glossary and concise executive presentation deck",
    ],
    testSummary: "Cross-checked empirical citations & calculation audit",
  },
];

export const READINESS_CHECKS: ReadinessItem[] = [
  {
    area: "testing",
    title: "Boundary & regression unit tests",
    check: "Cover exact threshold edges, invalid inputs, and state transitions in automated tests.",
    whyItMatters: "Prevents off-by-one defects like integer gaps between 34 and 35 mph in risk rules.",
    severity: "blocker",
  },
  {
    area: "testing",
    title: "Live end-to-end smoke test",
    check: "Verify health endpoint, primary happy path, and one unauthorized/error path after deploy.",
    whyItMatters: "Catches runtime ESM/CJS mismatches, missing env vars, and CORS issues unseen in unit tests.",
    severity: "blocker",
  },
  {
    area: "security",
    title: "Guard tool outputs server-side",
    check: "Validate MCP tool payloads with checkToolResult before returning them from /api/mcp.",
    whyItMatters: "Anyone can call a public MCP endpoint directly without the browser UI guards.",
    severity: "blocker",
  },
  {
    area: "security",
    title: "Enforce body limits and rate limiting",
    check: "Cap JSON-RPC request body size (e.g., 16 KB) and throttle requests per visitor IP.",
    whyItMatters: "Protects stateless serverless routes from oversized payload spikes and abuse.",
    severity: "recommended",
  },
  {
    area: "deployment",
    title: "Public access check (no accidental SSO gate)",
    check: "Confirm reviewers can load the production URL without platform login prompts.",
    whyItMatters: "Default team deployment protection blocks external reviewers with 401/403 screens.",
    severity: "blocker",
  },
  {
    area: "deployment",
    title: "Zero committed secrets",
    check: "Ensure .env files are gitignored and public keys use NEXT_PUBLIC_/VITE_ prefixes intentionally.",
    whyItMatters: "Prevents accidental credential leaks in public repositories and build bundles.",
    severity: "blocker",
  },
  {
    area: "accessibility",
    title: "Keyboard & screen-reader basics",
    check: "Label inputs/buttons explicitly, maintain contrast ratios, and keep focus order logical.",
    whyItMatters: "Ensures interactive panels, sliders, and chat controls work cleanly for every visitor.",
    severity: "recommended",
  },
  {
    area: "observability",
    title: "Clean browser console & runtime logs",
    check: "Check console errors/warnings and serverless runtime logs on first production hit.",
    whyItMatters: "Catches silent 404s, sprite warnings, and 500s before users report them.",
    severity: "recommended",
  },
];

export function searchProjects(filters: {
  category?: ProjectCategory;
  stack?: string;
  query?: string;
}): EngineeringProject[] {
  const stackNorm = filters.stack?.trim().toLowerCase() ?? "";
  const queryNorm = filters.query?.trim().toLowerCase() ?? "";

  return PROJECTS.filter((project) => {
    if (filters.category && project.category !== filters.category) return false;
    if (stackNorm) {
      const hasStack = project.stack.some((s) => s.toLowerCase().includes(stackNorm));
      if (!hasStack) return false;
    }
    if (queryNorm) {
      const haystack = [
        project.name,
        project.summary,
        ...project.stack,
        ...project.highlights,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(queryNorm)) return false;
    }
    return true;
  });
}

export function getReadinessChecklist(filters: {
  area?: ReadinessArea;
  severity?: "blocker" | "recommended";
}): ReadinessItem[] {
  return READINESS_CHECKS.filter((item) => {
    if (filters.area && item.area !== filters.area) return false;
    if (filters.severity && item.severity !== filters.severity) return false;
    return true;
  });
}
