import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/projects";
import { useT } from "@/i18n";

/**
 * Client websites right under the headline, so visitors see real work in the first
 * seconds. Horizontal scroll-snap strip; arrows on desktop, swipe on phones.
 */
export function WorkStrip({ projects }: { projects: Project[] }) {
  const t = useT().home.strip;
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section id="work-strip" aria-label={t.label} className="relative scroll-mt-24 pt-8 md:pt-10">
      <div className="container-x flex items-end justify-between gap-4">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
          <span className="text-brand-ink">//</span> {t.label}
        </p>
        <div className="hidden gap-2 md:flex">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label={t.prev}
            className="grid h-10 w-10 place-items-center rounded-full border border-border transition-colors hover:border-brand-ink hover:text-brand-ink"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label={t.next}
            className="grid h-10 w-10 place-items-center rounded-full border border-border transition-colors hover:border-brand-ink hover:text-brand-ink"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div
        ref={ref}
        className="no-scrollbar mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 scroll-pl-5 md:px-[max(2.5rem,calc((100vw_-_84rem)/2_+_2.5rem))] md:scroll-pl-[max(2.5rem,calc((100vw_-_84rem)/2_+_2.5rem))] pb-4"
      >
        {projects.map((p, i) => (
          <Link
            key={p.slug}
            to="/work/$slug"
            params={{ slug: p.slug }}
            className="group w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]"
          >
            <div className="overflow-hidden rounded-2xl border border-border bg-card">
              {p.cover && (
                <img
                  src={p.cover}
                  alt={`${p.title} website`}
                  loading={i < 3 ? "eager" : "lazy"}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              )}
            </div>
            <div className="mt-3 sm:flex sm:items-baseline sm:justify-between sm:gap-3">
              <p className="truncate font-semibold group-hover:text-brand-ink">{p.title}</p>
              <p className="mt-0.5 shrink-0 text-xs text-muted-foreground sm:mt-0">{p.category}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/** Home sections each journey step points at, top to bottom. */
const STOPS = [
  { id: "top", step: 0 },
  { id: "services", step: 1 },
  { id: "lead-demo", step: 2 },
  { id: "automation", step: 3 },
  { id: "contact", step: 5 },
] as const;

/**
 * The page's one idea: you scroll from visitor to booked client. A slim rail on the
 * left edge of large screens lights up each pipeline step as its section comes into view.
 */
export function JourneyRail() {
  const t = useT();
  const steps = [0, 1, 2, 3, 5].map((i) => t.console.steps[i] ?? "");
  const [active, setActive] = useState(0);

  useEffect(() => {
    const els = STOPS.map((s) => document.getElementById(s.id));
    const onScroll = () => {
      const mid = window.innerHeight * 0.45;
      let a = 0;
      els.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < mid) a = i;
      });
      // last stop as soon as the contact band is visible
      const last = els[els.length - 1];
      if (last && last.getBoundingClientRect().top < window.innerHeight * 0.8) a = els.length - 1;
      setActive(a);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label={t.home.journey}
      className="pointer-events-none fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 2xl:block"
    >
      <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground [writing-mode:vertical-rl] rotate-180">
        {t.home.journey}
      </p>
      <ol className="relative space-y-5 border-l border-border pl-4">
        <span
          aria-hidden
          className="absolute -left-px top-0 w-px bg-brand-ink transition-all duration-500"
          style={{ height: `${(active / (STOPS.length - 1)) * 100}%` }}
        />
        {STOPS.map((s, i) => (
          <li key={s.id} className="pointer-events-auto relative">
            <span
              aria-hidden
              className={`absolute -left-[1.3rem] top-1.5 h-2 w-2 rounded-full transition-colors ${
                i <= active ? "bg-brand-ink" : "bg-border"
              }`}
            />
            <a
              href={`#${s.id}`}
              aria-current={i === active ? "step" : undefined}
              className={`block font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                i === active
                  ? "font-semibold text-brand-ink"
                  : i < active
                    ? "text-foreground/70"
                    : "text-muted-foreground/70 hover:text-foreground"
              }`}
            >
              {steps[i]}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
