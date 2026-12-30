import {
  CheckCircle2,
  ExternalLink,
  GitBranch,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { PROJECTS, READINESS_CHECKS } from "../lib/catalog.ts";
import { AssistantPanel } from "./AssistantPanel.tsx";

const CATEGORY_BADGE: Record<string, string> = {
  fullstack: "bg-teal-500/15 text-teal-300 border-teal-500/30",
  ai: "bg-sky-500/15 text-sky-300 border-sky-500/30",
  quality: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  data: "bg-violet-500/15 text-violet-300 border-violet-500/30",
};

export default function HomePage() {
  const blockerCount = READINESS_CHECKS.filter((c) => c.severity === "blocker").length;

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero */}
      <header className="mb-8 flex flex-col gap-5 rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900/95 to-[#08222c] p-7 shadow-xl sm:p-9">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-500/35 bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-300">
            <Sparkles className="h-3.5 w-3.5" />
            Powered by TensorPass AI Connect + Stateless MCP
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            <a
              href="https://github.com/asteroidcrib729/faraz-aiconnect-demo"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-1.5 font-medium text-slate-200 transition hover:border-teal-400/60 hover:text-white"
            >
              <GitBranch className="h-3.5 w-3.5 text-teal-400" />
              Source Code
            </a>
            <a
              href="https://github.com/tensorpass/aiconnect"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-1.5 font-medium text-slate-200 transition hover:border-sky-400/60 hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5 text-sky-400" />
              @tensorpass/aiconnect
            </a>
          </div>
        </div>

        <div className="max-w-3xl">
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Faraz Lab — Interactive Engineering &amp; Release-Readiness Hub
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Ask the embedded <strong className="text-white">AI Connect</strong> chat about shipped
            projects or release/QA blockers. Answers run on{" "}
            <strong className="text-white">each visitor&apos;s own AI account</strong> (via AI
            Wallet or web sign-in) with zero server-side LLM API keys, calling this app&apos;s own
            stateless <code className="rounded bg-slate-800 px-1.5 py-0.5 text-teal-300">/api/mcp</code>{" "}
            server protected by shared guard policies and rate limiting.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-950/55 px-4 py-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              MCP Tools
            </div>
            <div className="mt-1 text-lg font-bold text-white">2 Guarded Read-Only Tools</div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/55 px-4 py-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Catalog Coverage
            </div>
            <div className="mt-1 text-lg font-bold text-white">
              {PROJECTS.length} Projects · {READINESS_CHECKS.length} Checks ({blockerCount} Blockers)
            </div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/55 px-4 py-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Security Posture
            </div>
            <div className="mt-1 text-lg font-bold text-teal-300">
              60 req/min · 16 KB cap · Shared Guards
            </div>
          </div>
        </div>
      </header>

      {/* Main Split: Catalog & Readiness Left, Live AI Connect Chat Right */}
      <section className="grid grid-cols-1 gap-7 lg:grid-cols-12">
        <div className="space-y-7 lg:col-span-7">
          {/* Projects */}
          <div>
            <div className="mb-3 flex items-center gap-2">
              <Terminal className="h-4 w-4 text-teal-400" />
              <h2 className="text-lg font-bold text-white">Shipped Projects Catalog</h2>
            </div>
            <div className="space-y-3">
              {PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className="rounded-2xl border border-slate-800 bg-slate-900/65 p-5 transition hover:border-slate-700"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-white">{project.name}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        {project.summary}
                      </p>
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase ${
                        CATEGORY_BADGE[project.category] ?? ""
                      }`}
                    >
                      {project.category}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-slate-800/90 px-2 py-0.5 text-[11px] font-medium text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {project.testSummary}
                    </span>
                    <div className="flex items-center gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-medium text-teal-300 hover:underline"
                        >
                          Live Demo ↗
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-medium text-slate-300 hover:text-white hover:underline"
                        >
                          GitHub ↗
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Release Readiness */}
          <div>
            <div className="mb-3 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-amber-400" />
              <h2 className="text-lg font-bold text-white">Release &amp; QA Readiness Checks</h2>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {READINESS_CHECKS.map((item) => (
                <div
                  key={`${item.area}-${item.title}`}
                  className="rounded-xl border border-slate-800 bg-slate-900/60 p-4"
                >
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {item.area}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
                        item.severity === "blocker"
                          ? "bg-rose-500/15 text-rose-300"
                          : "bg-slate-800 text-slate-300"
                      }`}
                    >
                      {item.severity}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-white">{item.title}</div>
                  <p className="mt-1 text-xs leading-snug text-slate-400">{item.check}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Live AI Connect Chat Panel */}
        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-6">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Try AI Connect Live</h2>
              <span className="text-xs text-slate-400">Same-origin MCP: /api/mcp</span>
            </div>
            <AssistantPanel />
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              Install{" "}
              <a
                href="https://chromewebstore.google.com/detail/ai-wallet/gkmgamdkmlidbjfmheeghkcjdofdafge"
                target="_blank"
                rel="noreferrer"
                className="text-teal-400 hover:underline"
              >
                AI Wallet
              </a>{" "}
              or sign in with OpenRouter to chat immediately. Add{" "}
              <code className="rounded bg-slate-800/90 px-1 py-0.5 text-[11px] text-slate-300">
                NEXT_PUBLIC_TENSORPASS_SITE_KEY
              </code>{" "}
              in deployment env vars to also enable TensorPass free answers and Explore listing.
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
}
