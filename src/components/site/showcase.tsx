import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Heart, Send, Star } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { domainOf } from "@/components/site/parts";
import { useEmailModal } from "@/components/site/contact-actions";
import { portrait, type Project } from "@/lib/projects";
import { testimonials } from "@/lib/testimonials";
import { fmt, useT } from "@/i18n";

const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------ */
/* Crossed ribbon marquee                                              */
/* ------------------------------------------------------------------ */

function RibbonRow({
  items,
  reverse,
  className,
}: {
  items: string[];
  reverse?: boolean;
  className: string;
}) {
  return (
    <div className={`marquee overflow-hidden py-3.5 shadow-xl ${className}`}>
      <ul className={`marquee-track flex w-max items-center ${reverse ? "marquee-reverse" : ""}`}>
        {[...items, ...items].map((s, i) => (
          <li
            key={`${s}-${i}`}
            aria-hidden={i >= items.length ? true : undefined}
            className="flex shrink-0 items-center gap-6 whitespace-nowrap pr-6 text-sm font-semibold md:text-base"
          >
            {s}
            <span className="h-1.5 w-1.5 rounded-full bg-current opacity-60" aria-hidden />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Two marquee ribbons crossing each other at an angle, in brand blue and navy. */
export function RibbonMarquee({ top, bottom }: { top: string[]; bottom: string[] }) {
  return (
    <div className="relative overflow-hidden py-16 md:py-20" aria-label="Services and tools">
      <div className="relative -mx-4">
        <RibbonRow items={top} className="-rotate-[3deg] bg-brand text-white" />
        <RibbonRow
          items={bottom}
          reverse
          className="dark absolute inset-x-0 top-0 rotate-[2deg] bg-[oklch(0.16_0.06_266)] text-white"
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Stacking project cards                                              */
/* ------------------------------------------------------------------ */

/** Featured projects as full-width cards that pile on top of each other as you scroll. */
export function StackedWork({ projects }: { projects: Project[] }) {
  const w = useT().home.work;
  return (
    <ol className="mt-14 space-y-8 md:space-y-10">
      {projects.map((p, i) => (
        <li
          key={p.slug}
          className="md:sticky"
          style={{ top: `calc(6rem + ${i * 1}rem)`, zIndex: i + 1 }}
        >
          <article className="group grid overflow-hidden rounded-[2rem] border border-border bg-card shadow-[0_-12px_40px_-20px_rgb(0_0_0/0.35)] md:min-h-[26rem] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="dark band-dark flex flex-col p-8 md:p-10">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand-ink">
                {p.number} · {p.industry}
              </p>
              <h3 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">{p.title}</h3>
              <p className="mt-4 line-clamp-4 leading-relaxed text-muted-foreground">
                {p.overview}
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-8 text-sm font-semibold">
                <Link
                  to="/work/$slug"
                  params={{ slug: p.slug }}
                  className="inline-flex items-center gap-1.5 hover:text-brand-ink"
                >
                  {w.caseStudy}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
                {p.liveUrl && (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
                    {w.visit} · {domainOf(p.liveUrl)}
                  </a>
                )}
              </div>
            </div>
            <Link
              to="/work/$slug"
              params={{ slug: p.slug }}
              tabIndex={-1}
              aria-hidden
              className="flex items-center bg-brand-soft p-5 md:p-8"
            >
              {p.cover && (
                <img
                  src={p.cover}
                  srcSet={p.coverLarge ? `${p.cover} 1200w, ${p.coverLarge} 2000w` : undefined}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  width={1200}
                  height={750}
                  alt=""
                  loading="lazy"
                  className="w-full rounded-xl shadow-2xl transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              )}
            </Link>
          </article>
        </li>
      ))}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* Testimonials as a chat on a phone                                   */
/* ------------------------------------------------------------------ */

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const tints = [
  "bg-brand-soft text-brand-ink",
  "bg-sky-100 text-sky-800",
  "bg-indigo-100 text-indigo-800",
];

function Typing() {
  return (
    <div
      className="ml-10 inline-flex gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-sm"
      aria-hidden
    >
      {[0, 1, 2].map((d) => (
        <span
          key={d}
          className="h-1.5 w-1.5 animate-bounce rounded-full bg-neutral-400"
          style={{ animationDelay: `${d * 120}ms` }}
        />
      ))}
    </div>
  );
}

/** "What clients say": reviews pop in one by one as chat messages. Hidden while testimonials.ts is empty. */
export function ChatTestimonials() {
  const t = useT().testimonials;
  const { open } = useEmailModal();
  const root = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const total = testimonials.length + 1; // reviews, then "your project could be next"

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (reduced()) {
      setShown(total);
      return;
    }
    let timers: number[] = [];
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        let at = 300;
        for (let i = 0; i < total; i++) {
          timers.push(window.setTimeout(() => setTyping(true), at));
          at += 900;
          timers.push(
            window.setTimeout(() => {
              setTyping(false);
              setShown(i + 1);
            }, at),
          );
          at += 350;
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
      timers = [];
    };
  }, [total]);

  if (testimonials.length === 0) return null;

  const pills = testimonials.filter((x) => x.highlight).slice(0, 6);
  const pillSpots = [
    "left-[4%] top-[14%] -rotate-3",
    "right-[5%] top-[22%] rotate-3",
    "left-[9%] top-[46%] rotate-2",
    "right-[3%] top-[62%] -rotate-2",
    "left-[4%] top-[78%] -rotate-1",
    "right-[10%] top-[86%] rotate-2",
  ];

  const start = (e?: FormEvent) => {
    e?.preventDefault();
    open(draft.trim() || undefined);
  };

  return (
    <section
      ref={root}
      id="reviews"
      className="relative scroll-mt-24 overflow-hidden border-t border-border bg-[radial-gradient(60rem_30rem_at_50%_40%,var(--brand-soft),transparent_70%)] py-24 md:py-32"
    >
      <div className="container-x">
        <div className="text-center">
          <p className="eyebrow mx-auto">{t.eyebrow}</p>
          <h2 className="display mt-4 text-4xl md:text-6xl">
            {t.title} <em>{t.titleEm}</em>
          </h2>
        </div>

        <div className="relative mt-14">
          {pills.map((p, i) => (
            <p
              key={p.name + i}
              aria-hidden
              className={`absolute hidden items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-neutral-900 shadow-lg lg:flex ${pillSpots[i]}`}
            >
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />“{p.highlight}”
            </p>
          ))}

          {/* Phone */}
          <div className="relative mx-auto w-full max-w-[22rem] rounded-[2.75rem] border-[10px] border-neutral-950 bg-neutral-950 shadow-2xl">
            <div
              className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-neutral-950"
              aria-hidden
            />
            <div className="flex h-[36rem] flex-col overflow-hidden rounded-[2.1rem] bg-[oklch(0.975_0.01_265)] text-neutral-900">
              <header className="flex items-center gap-3 border-b border-neutral-200 bg-white px-4 pb-3 pt-8">
                <div className="flex -space-x-2" aria-hidden>
                  {testimonials.slice(0, 3).map((x, i) => (
                    <span
                      key={x.name}
                      className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-[10px] font-bold ${tints[i % 3]}`}
                    >
                      {initials(x.name)}
                    </span>
                  ))}
                </div>
                <div className="leading-tight">
                  <p className="text-sm font-bold">{t.chatTitle}</p>
                  <p className="text-xs text-neutral-500">
                    {fmt(t.reviews, { n: testimonials.length })}
                  </p>
                </div>
              </header>

              <ol
                className="no-scrollbar flex flex-1 flex-col justify-end gap-4 overflow-y-auto px-4 py-4"
                aria-live="polite"
              >
                {testimonials.slice(0, shown).map((x, i) => (
                  <li key={x.name + i} className="animate-rise flex items-end gap-2">
                    <span
                      aria-hidden
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${tints[i % 3]}`}
                    >
                      {initials(x.name)}
                    </span>
                    <figure className="min-w-0">
                      <blockquote className="relative rounded-2xl rounded-bl-md bg-white px-4 py-3 text-sm leading-relaxed shadow-sm">
                        {x.quote}
                        <Heart
                          className="absolute -bottom-2 -right-2 h-6 w-6 rounded-full border border-neutral-200 bg-white p-1 text-neutral-400"
                          aria-hidden
                        />
                      </blockquote>
                      <figcaption className="mt-1.5 flex flex-wrap items-center gap-x-1.5 text-xs">
                        <span className="font-semibold">{x.name}</span>
                        {(x.company || x.role) && (
                          <span className="text-neutral-500">· {x.company ?? x.role}</span>
                        )}
                        <span className="text-amber-400" aria-label="5 stars">
                          ★★★★★
                        </span>
                      </figcaption>
                    </figure>
                  </li>
                ))}
                {shown > testimonials.length && (
                  <li className="animate-rise flex items-end gap-2">
                    <img
                      src={portrait}
                      alt=""
                      className="h-8 w-8 shrink-0 rounded-full object-cover"
                    />
                    <div>
                      <p className="rounded-2xl rounded-bl-md bg-brand px-4 py-3 text-sm font-medium text-white">
                        {t.next}
                      </p>
                      <p className="mt-1.5 text-xs font-semibold">Onjoko Shakur</p>
                    </div>
                  </li>
                )}
                {typing && (
                  <li>
                    <Typing />
                  </li>
                )}
              </ol>

              <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-3">
                {t.chips.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => open(c)}
                    className="shrink-0 rounded-full border border-brand px-3 py-1.5 text-xs font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
                  >
                    {c}
                  </button>
                ))}
              </div>
              <form
                onSubmit={start}
                className="flex items-center gap-2 border-t border-neutral-200 bg-white p-3"
              >
                <label htmlFor="chat-draft" className="sr-only">
                  {t.placeholder}
                </label>
                <input
                  id="chat-draft"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={t.placeholder}
                  className="min-w-0 flex-1 rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2.5 text-sm text-neutral-900 outline-none placeholder:text-neutral-400 focus:border-brand"
                />
                <button
                  type="submit"
                  aria-label={t.send}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-hover"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
