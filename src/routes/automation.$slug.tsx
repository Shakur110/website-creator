import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { CtaBand, Reveal, domainOf } from "@/components/site/parts";
import { BookCallButton } from "@/components/site/contact-actions";
import { CaseStatus, FlowDiagram, StatusBadge, StatusLegend } from "@/components/site/automation";
import { automationCases, getAutomationCase } from "@/lib/automations";
import { absUrl, breadcrumbLd, canonicalLink, OG_IMAGE, PERSON_ID, shareTags } from "@/lib/seo";

export const Route = createFileRoute("/automation/$slug")({
  loader: ({ params }) => {
    const c = getAutomationCase(params.slug);
    if (!c) throw notFound();
    const i = automationCases.indexOf(c);
    return { c, next: automationCases[(i + 1) % automationCases.length]! };
  },
  head: ({ loaderData }) => {
    const c = loaderData?.c;
    if (!c)
      return {
        meta: [
          { title: "Case study not found — Onjoko Shakur" },
          { name: "robots", content: "noindex" },
        ],
      };
    const title = `${c.client} — ${c.kind === "Solution concept" ? "Automation Concept" : "CRM & Automation Case Study"} | Onjoko Shakur`;
    const path = `/automation/${c.slug}`;
    return {
      meta: [
        { title },
        { name: "description", content: c.problem },
        { property: "og:title", content: title },
        { property: "og:description", content: c.problem },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...shareTags(path, title, c.problem),
      ],
      links: [canonicalLink(path)],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "CreativeWork",
                name: `${c.client}: ${c.problem}`,
                description: c.strategy.join(" "),
                genre: "CRM & automation",
                url: absUrl(path),
                image: c.image ? absUrl(c.image) : OG_IMAGE,
                creator: { "@id": PERSON_ID },
                keywords: c.tools.join(", "),
                creativeWorkStatus: c.kind,
              },
              breadcrumbLd([
                ["Automation", "/automation"],
                [c.client, path],
              ]),
            ],
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="container-x pb-40 pt-48">
      <h1 className="display text-5xl">Case study not found.</h1>
      <Link to="/automation" className="btn btn-primary mt-8">
        All automation case studies
      </Link>
    </div>
  ),
  component: AutomationCaseStudy,
});

function Section({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <section className="grid gap-6 border-t border-border py-12 md:grid-cols-12 md:py-16">
        <div className="md:col-span-3">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            <span className="text-brand-ink">{n}</span> / {title}
          </p>
        </div>
        <div className="md:col-span-9">{children}</div>
      </section>
    </Reveal>
  );
}

const Paras = ({ items }: { items: string[] }) => (
  <div className="space-y-4 text-lg leading-relaxed">
    {items.map((t) => (
      <p key={t}>{t}</p>
    ))}
  </div>
);

function AutomationCaseStudy() {
  const { c, next } = Route.useLoaderData();

  return (
    <>
      {/* 1. Cover */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-brand-soft blur-3xl"
        />
        <div className="container-x relative pb-10 pt-32 md:pt-40">
          <Link
            to="/automation"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-brand-ink"
          >
            <ArrowLeft className="h-4 w-4" /> All automation case studies
          </Link>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
              {c.number} · {c.kind}
            </span>
            <CaseStatus c={c} />
          </div>
          <h1 className="display animate-rise mt-5 text-5xl md:text-7xl">{c.client}</h1>
          <p className="mt-2 text-muted-foreground">{c.industry}</p>
          <p className="animate-rise mt-8 max-w-3xl text-2xl font-semibold leading-snug md:text-3xl">
            {c.problem}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <BookCallButton className="btn btn-primary" label="Discuss a similar system" />
            {c.websiteSlug && (
              <Link to="/work/$slug" params={{ slug: c.websiteSlug }} className="btn btn-outline">
                See the website project
              </Link>
            )}
            {c.liveUrl && (
              <a
                href={c.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="group btn btn-outline"
              >
                {domainOf(c.liveUrl)}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </a>
            )}
          </div>
          {c.kind !== "Delivered project" && (
            <p className="mt-8 max-w-3xl rounded-2xl border border-dashed border-border bg-card px-5 py-4 text-sm leading-relaxed text-muted-foreground">
              {c.kind === "Solution concept"
                ? "This is a solution concept. Steps marked Concept were designed and proposed, not implemented. Only steps marked Built are live."
                : "Part of this system is live and part is a proposed next phase. Each step below is labelled Built or Concept."}
            </p>
          )}
        </div>
      </section>

      <div className="container-x pb-10">
        <Section n="02" title="Background">
          <Paras items={c.background} />
        </Section>

        <Section n="03" title="Challenge">
          <ul className="space-y-4">
            {c.challenge.map((t) => (
              <li key={t} className="flex gap-3 text-lg leading-relaxed">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-ink" />
                {t}
              </li>
            ))}
          </ul>
        </Section>

        <Section n="04" title="Strategy">
          <Paras items={c.strategy} />
        </Section>

        <Section n="05" title="Architecture">
          <div className="space-y-5">
            <StatusLegend />
            {c.architecture.map((a) => (
              <FlowDiagram key={a.title} title={a.title} steps={a.steps} />
            ))}
          </div>
        </Section>

        <Section n="06" title="Implementation">
          <div className="grid gap-4 md:grid-cols-2">
            {c.implementation.map((g) => (
              <div key={g.title} className="rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-bold">{g.title}</h3>
                  <StatusBadge status={g.status} />
                </div>
                <ul className="mt-4 space-y-2.5">
                  {g.items.map((t) => (
                    <li key={t} className="flex gap-2.5 text-sm leading-relaxed">
                      <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section n="07" title="Outcome">
          <ul className="space-y-3">
            {c.outcome.map((o) => (
              <li
                key={o.text}
                className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-start sm:gap-4"
              >
                <StatusBadge status={o.status} />
                <span className="leading-relaxed">{o.text}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section n="08" title="Tools">
          <ul className="flex flex-wrap gap-2">
            {c.tools.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
        </Section>

        <Reveal>
          <Link
            to="/automation/$slug"
            params={{ slug: next.slug }}
            className="group mt-4 flex items-center justify-between gap-6 rounded-3xl border border-border bg-card p-7 transition-colors hover:border-brand-ink md:p-9"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                Next case study
              </p>
              <p className="mt-2 text-2xl font-bold md:text-3xl">{next.client}</p>
              <p className="mt-1 text-muted-foreground">{next.problem}</p>
            </div>
            <ArrowRight className="h-7 w-7 shrink-0 text-brand-ink transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
      <CtaBand />
    </>
  );
}
