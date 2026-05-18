"use client";

import { useState } from "react";
import { mockAgentCard } from "@/lib/mock/mockAgentCard";

function Badge({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "blue" | "green" | "yellow" | "red" | "neutral";
}) {
  const styles = {
    blue: "border-blue-200 bg-blue-50 text-blue-700",
    green: "border-emerald-200 bg-emerald-50 text-emerald-700",
    yellow: "border-amber-200 bg-amber-50 text-amber-700",
    red: "border-red-200 bg-red-50 text-red-700",
    neutral: "border-slate-200 bg-slate-50 text-slate-700",
  };

  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${styles[tone]}`}
    >
      {children}
    </span>
  );
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-slate-950">{title}</h2>
        {description && (
          <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-500">
            {description}
          </p>
        )}
      </div>

      {children}
    </section>
  );
}

function MiniCard({
  title,
  value,
  tone = "neutral",
}: {
  title: string;
  value: string;
  tone?: "blue" | "green" | "yellow" | "red" | "neutral";
}) {
  const styles = {
    blue: "text-blue-700",
    green: "text-emerald-700",
    yellow: "text-amber-700",
    red: "text-red-700",
    neutral: "text-slate-950",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
        {title}
      </p>
      <p className={`mt-2 text-lg font-semibold ${styles[tone]}`}>{value}</p>
    </div>
  );
}

function Evidence({
  document,
  quote,
}: {
  document: string;
  quote: string;
}) {
  return (
    <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3">
      <p className="text-xs font-medium text-slate-500">
        Evidence from {document}
      </p>
      <p className="mt-1 text-xs leading-5 text-slate-600">“{quote}”</p>
    </div>
  );
}

function SidebarMenu() {
  const [open, setOpen] = useState(false);

  const links = [
  { label: "Overview", href: "#overview" },
  { label: "Product Intelligence", href: "#product" },
  { label: "Pricing", href: "#pricing" },
  { label: "Security & Compliance", href: "#security" },
  { label: "Support Policy", href: "#support" },
  { label: "Integrations", href: "#integrations" },
  { label: "API Actions", href: "#api-actions" },
  { label: "Download JSON", href: "#download" },
  { label: "Readiness Gaps", href: "#readiness" },
];

  function handleClick() {
    setOpen(false);
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed left-4 top-4 z-40 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-900 shadow-sm transition hover:bg-slate-50"
        aria-label="Open section menu"
      >
        <span className="text-2xl leading-none">☰</span>
      </button>

      <div
        className={`fixed inset-0 z-50 transition ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <button
          className={`absolute inset-0 bg-slate-950/40 backdrop-blur-sm transition-opacity duration-300 ease-out ${
            open ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setOpen(false)}
          aria-label="Close menu"
        />

        <aside
          className={`absolute left-0 top-0 h-full w-80 max-w-[85vw] border-r border-slate-200 bg-white p-5 shadow-2xl transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div
            className={`transition-all delay-75 duration-300 ${
              open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            }`}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-950">
                  Agent Card Sections
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Jump to a section
                </p>
              </div>

              <button
                onClick={() => setOpen(false)}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
              >
                Close
              </button>
            </div>

            <nav className="grid gap-2">
              {links.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleClick}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                  style={{
                    transitionDelay: open ? `${index * 25}ms` : "0ms",
                  }}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </aside>
      </div>
    </>
  );
}

export default function AgentCardPage() {
  const card = mockAgentCard;

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-100 text-slate-950">
      <SidebarMenu />

      <div className="mx-auto max-w-6xl px-4 py-8 pt-20 sm:px-6">
        <section
          id="overview"
          className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
        >
          <div className="grid gap-8 lg:grid-cols-[1fr_260px] lg:items-start">
            <div>
              <div className="mb-4 flex flex-wrap gap-2">
                <Badge tone="blue">Generated Agent Card</Badge>
                <Badge>Schema v{card.metadata.schemaVersion}</Badge>
                <Badge>{card.metadata.sourceDocuments.length} sources</Badge>
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-slate-950 md:text-5xl">
                {card.company.name}
              </h1>

              <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
                {card.company.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <Badge>{card.company.industry}</Badge>
                <Badge tone="green">Evidence-backed</Badge>
                <Badge tone="yellow">Machine-readable</Badge>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
  <a
    href="/api/agent-card"
    download
    className="inline-flex rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
  >
    Download Agent Card JSON
  </a>

  <a
    href="#download"
    className="inline-flex rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
  >
    View export details
  </a>
</div>

            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-950 p-5 text-white shadow-sm">
              <p className="text-sm text-slate-300">Agent Readiness Score</p>

              <div className="mt-3 flex items-end gap-2">
                <p className="text-5xl font-bold">
                  {card.agentReadiness.score}
                </p>
                <p className="pb-2 text-sm text-slate-400">/ 100</p>
              </div>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-blue-400"
                  style={{ width: `${card.agentReadiness.score}%` }}
                />
              </div>

              <p className="mt-3 text-sm leading-6 text-slate-300">
                Grade {card.agentReadiness.grade}. Ready for controlled
                agent-facing use with a few missing fields.
              </p>
            </div>
          </div>
        </section>

        <div className="mt-6 grid gap-6">
          <div id="product" className="scroll-mt-24">
            <Section
              title="Product Intelligence"
              description="Structured product information extracted from the company documents."
            >
              {card.products.map((product) => (
                <div
                  key={product.name}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-5"
                >
                  <h3 className="text-xl font-semibold text-slate-950">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {product.description}
                  </p>

                  <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        Features
                      </p>

                      <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                        {product.features.map((feature) => (
                          <li key={feature} className="flex gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        Limitations
                      </p>

                      <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                        {product.limitations.map((limitation) => (
                          <li key={limitation} className="flex gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                            <span>{limitation}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {product.evidence[0] && (
                    <Evidence
                      document={product.evidence[0].document}
                      quote={product.evidence[0].quote}
                    />
                  )}
                </div>
              ))}
            </Section>
          </div>

          <div id="pricing" className="scroll-mt-24">
            <Section
              title="Pricing"
              description="Pricing plans converted into structured fields that an AI agent can compare."
            >
              <div className="grid gap-4 md:grid-cols-3">
                {card.pricing.plans.map((plan) => (
                  <div
                    key={plan.name}
                    className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-semibold text-slate-950">
                        {plan.name}
                      </h3>

                      <Badge
                        tone={plan.name === "Starter" ? "neutral" : "blue"}
                      >
                        {plan.billingPeriod || "custom"}
                      </Badge>
                    </div>

                    <p className="mt-4 text-3xl font-bold tracking-tight text-slate-950">
                      {plan.price}
                    </p>

                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      {plan.includedUsage}
                    </p>

                    {plan.limitations.length > 0 && (
                      <div className="mt-4 rounded-lg bg-amber-50 p-3">
                        <p className="text-xs font-semibold text-amber-800">
                          Limitations
                        </p>

                        <ul className="mt-2 space-y-1 text-xs leading-5 text-amber-800">
                          {plan.limitations.map((item) => (
                            <li key={item}>• {item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50 p-4">
                <p className="font-semibold text-blue-900">Free Trial</p>
                <p className="mt-1 text-sm leading-6 text-blue-800">
                  {card.pricing.freeTrial.available
                    ? card.pricing.freeTrial.duration
                    : "No free trial mentioned"}
                </p>
              </div>
            </Section>
          </div>

          <div id="security" className="scroll-mt-24">
            <Section
              title="Security & Compliance"
              description="Important trust and compliance signals normalized for agent use."
            >
              <div className="grid gap-4 md:grid-cols-4">
                <MiniCard title="SOC 2" value="In Progress" tone="yellow" />
                <MiniCard title="GDPR" value="Ready" tone="green" />
                <MiniCard title="HIPAA" value="Not Compliant" tone="red" />
                <MiniCard title="ISO 27001" value="Unknown" />
              </div>

              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
                <p className="font-semibold text-slate-950">Data Handling</p>

                <div className="mt-3 grid gap-3 md:grid-cols-3">
                  <MiniCard
                    title="Encryption at Rest"
                    value={
                      card.security.dataHandling.encryptionAtRest ? "Yes" : "No"
                    }
                    tone="green"
                  />

                  <MiniCard
                    title="Encryption in Transit"
                    value={
                      card.security.dataHandling.encryptionInTransit
                        ? "Yes"
                        : "No"
                    }
                    tone="green"
                  />

                  <MiniCard
                    title="Sub-processors"
                    value={String(
                      card.security.dataHandling.subProcessors.length
                    )}
                    tone="blue"
                  />
                </div>

                <p className="mt-4 text-sm leading-6 text-slate-600">
                  Retention: {card.security.dataHandling.dataRetention}
                </p>
              </div>
            </Section>
          </div>

          <div id="support" className="scroll-mt-24">
            <Section
              title="Support Policy"
              description="Support availability and response time commitments by plan."
            >
              <div className="grid gap-3 md:grid-cols-2">
                {card.policies.supportPolicy.responseTimes.map((item) => (
                  <div
                    key={item.plan}
                    className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <p className="text-sm font-medium text-slate-800">
                      {item.plan}
                    </p>
                    <p className="text-right text-sm text-slate-600">
                      {item.responseTime}
                    </p>
                  </div>
                ))}
              </div>
            </Section>
          </div>

          <div id="integrations" className="scroll-mt-24">
            <Section
              title="Integrations"
              description="Available and planned integrations extracted from company documentation."
            >
              <div className="flex flex-wrap gap-2">
                {card.integrations.map((integration) => (
                  <Badge
                    key={integration.name}
                    tone={
                      integration.availability === "planned"
                        ? "yellow"
                        : integration.availability === "zapier"
                          ? "blue"
                          : "green"
                    }
                  >
                    {integration.name} · {integration.availability}
                  </Badge>
                ))}
              </div>
            </Section>
          </div>

          <div id="api-actions" className="scroll-mt-24">
            <Section
              title="Available API Actions"
              description="Actions an AI agent could understand before attempting to call the company API."
            >
              <div className="grid gap-3">
                {card.apiActions.map((action) => (
                  <div
                    key={action.actionName}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-md bg-slate-950 px-2.5 py-1 text-xs font-bold text-white">
                        {action.method}
                      </span>

                      <code className="break-all rounded-md bg-white px-2.5 py-1 text-sm text-slate-700 ring-1 ring-slate-200">
                        {action.endpoint}
                      </code>
                    </div>

                    <p className="mt-3 font-semibold text-slate-950">
                      {action.actionName}
                    </p>

                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {action.description}
                    </p>

                    <p className="mt-2 text-xs font-medium text-slate-500">
                      Required plan: {action.requiredPlan}
                    </p>
                  </div>
                ))}
              </div>
            </Section>
          </div>

          <div id="download" className="scroll-mt-24">
  <Section
    title="Download Agent Card"
    description="Export the verified machine-readable company profile as JSON for AI agents, marketplaces, procurement tools, or enterprise systems."
  >
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-base font-semibold text-slate-950">
            cleardesk-agent-card.json
          </p>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Includes company overview, products, pricing, support policy,
            security posture, integrations, API actions, evidence, missing
            fields, and readiness metadata.
          </p>
        </div>

        <a
          href="/api/agent-card"
          download
          className="inline-flex w-fit items-center justify-center rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
        >
          Download JSON
        </a>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-3">
        <MiniCard
          title="Format"
          value="JSON"
          tone="blue"
        />

        <MiniCard
          title="Schema"
          value={`v${card.metadata.schemaVersion}`}
          tone="green"
        />

        <MiniCard
          title="Source Docs"
          value={String(card.metadata.sourceDocuments.length)}
          tone="neutral"
        />
      </div>
    </div>
  </Section>
</div>

          <div id="readiness" className="scroll-mt-24">
            <Section
              title="Readiness Gaps"
              description="Missing fields and recommendations that would make this company more agent-readable."
            >
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <p className="mb-3 text-sm font-semibold text-slate-900">
                    Missing Fields
                  </p>

                  <div className="space-y-3">
                    {card.agentReadiness.missingFields.map((field) => (
                      <div
                        key={field}
                        className="rounded-lg border border-amber-200 bg-amber-50 p-3"
                      >
                        <p className="break-all text-sm font-medium text-amber-900">
                          {field}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-3 text-sm font-semibold text-slate-900">
                    Recommendations
                  </p>

                  <ul className="space-y-3 text-sm leading-6 text-slate-600">
                    {card.agentReadiness.recommendations.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Section>
          </div>
        </div>
      </div>
    </main>
  );
}