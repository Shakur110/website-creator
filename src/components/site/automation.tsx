import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronRight } from "lucide-react";
import type { AutomationCase, BuildStatus, FlowStep } from "@/lib/automations";

const STATUS: Record<BuildStatus, { label: string; cls: string; dot: string }> = {
  built: {
    label: "Built",
    cls: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    dot: "bg-emerald-500",
  },
  concept: {
    label: "Concept",
    cls: "border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300",
    dot: "bg-amber-500",
  },
  planned: {
    label: "Planned",
    cls: "border-sky-500/35 bg-sky-500/10 text-sky-700 dark:text-sky-300",
    dot: "bg-sky-500",
  },
};

export function StatusBadge({ status, label }: { status: BuildStatus; label?: string }) {
  const s = STATUS[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] ${s.cls}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {label ?? s.label}
    </span>
  );
}

const toneStatus = (tone: AutomationCase["status"]["tone"]): BuildStatus =>
  tone === "built" ? "built" : tone === "concept" ? "concept" : "planned";

export function CaseStatus({ c }: { c: AutomationCase }) {
  return <StatusBadge status={toneStatus(c.status.tone)} label={c.status.label} />;
}

/** Legend explaining the three labels, shown wherever flows appear. */
export function StatusLegend() {
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
      <StatusBadge status="built" /> <span className="mr-2">implemented and working</span>
      <StatusBadge status="planned" />{" "}
      <span className="mr-2">in the agreed scope, not yet live</span>
      <StatusBadge status="concept" /> <span>designed and proposed</span>
    </div>
  );
}

function Node({ step, i }: { step: FlowStep; i: number }) {
  const s = STATUS[step.status];
  return (
    <div
      className={`relative flex h-full flex-col rounded-2xl border bg-card p-4 ${
        step.status === "built" ? "border-border" : "border-dashed border-border"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-muted-foreground">
          {String(i + 1).padStart(2, "0")}
        </span>
        <span className={`h-2 w-2 rounded-full ${s.dot}`} title={s.label} aria-label={s.label} />
      </div>
      <p className="mt-2 font-semibold leading-snug">{step.label}</p>
      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-brand-ink">
        {step.tool}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.detail}</p>
    </div>
  );
}

/** A left-to-right flow of steps (stacked with down arrows on phones). */
export function FlowDiagram({ title, steps }: { title: string; steps: FlowStep[] }) {
  return (
    <figure className="rounded-3xl border border-border bg-background/60 p-5 md:p-6">
      <figcaption className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
        <span className="text-brand-ink">//</span> {title}
      </figcaption>
      <ol className="flex flex-col items-stretch gap-2 lg:flex-row">
        {steps.map((s, i) => (
          <li key={s.label} className="flex flex-col items-stretch gap-2 lg:flex-1 lg:flex-row">
            <div className="lg:flex-1">
              <Node step={s} i={i} />
            </div>
            {i < steps.length - 1 && (
              <div
                aria-hidden
                className="flex items-center justify-center text-brand-ink lg:w-5 lg:shrink-0"
              >
                <ChevronDown className="h-5 w-5 lg:hidden" />
                <ChevronRight className="hidden h-5 w-5 lg:block" />
              </div>
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}

export function AutomationCard({ c }: { c: AutomationCase }) {
  const flow = c.architecture[0]!;
  return (
    <Link
      to="/automation/$slug"
      params={{ slug: c.slug }}
      className="group flex h-full flex-col rounded-3xl border border-border bg-card p-6 transition-colors hover:border-brand-ink md:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs text-muted-foreground">
          {c.number} · {c.kind}
        </span>
        <CaseStatus c={c} />
      </div>
      <h3 className="mt-5 text-2xl font-bold tracking-tight">{c.client}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{c.industry}</p>
      <p className="mt-4 leading-relaxed">{c.problem}</p>
      <div className="mt-5 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
        {flow.steps.map((s, i) => (
          <span key={s.label} className="inline-flex items-center gap-1.5">
            <span className="rounded-full border border-border px-2.5 py-1">{s.label}</span>
            {i < flow.steps.length - 1 && <ArrowRight className="h-3 w-3 text-brand-ink" />}
          </span>
        ))}
      </div>
      <div className="mt-auto flex items-end justify-between gap-4 pt-6">
        <p className="text-xs text-muted-foreground">{c.tools.slice(0, 4).join(" · ")}</p>
        <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-ink">
          Case study{" "}
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
