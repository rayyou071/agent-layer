import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex max-w-6xl flex-col px-6 py-24">
        <div className="mb-6 inline-flex w-fit rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
          Track 4: Data & Intelligence
        </div>

        <h1 className="max-w-4xl text-5xl font-bold tracking-tight md:text-7xl">
          Verified company data for the age of AI agents.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          Companies have websites for humans. AgentLayer gives them a verified,
          machine-readable interface for AI agents by turning messy documents,
          policies, pricing pages, and API docs into a structured Agent Card.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/ingest"
            className="rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            Generate Agent Card
          </Link>

          <Link
            href="/agent-card"
            className="rounded-xl border border-slate-700 px-6 py-3 font-semibold text-slate-200 transition hover:bg-slate-900"
          >
            View Demo Card
          </Link>
        </div>

        <div className="mt-20 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <h2 className="text-xl font-semibold">Ingest documents</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Load company pricing, refund, security, support, integrations, and
              API documentation.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <h2 className="text-xl font-semibold">Generate Agent Card</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Extract products, pricing, compliance, limitations, integrations,
              and available actions into structured JSON.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <h2 className="text-xl font-semibold">Verify readiness</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Detect missing fields, contradictions, weak evidence, and whether
              the company is ready for AI-agent consumption.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}