import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHero, Reveal } from "@/components/site/parts";
import { AutomationCard, StatusLegend } from "@/components/site/automation";
import { automationCases } from "@/lib/automations";
import { absUrl, breadcrumbLd, canonicalLink, PERSON_ID, shareTags } from "@/lib/seo";

const TITLE = "CRM & Automation Case Studies — Onjoko Shakur";
const DESC =
  "Real business problems and the CRM, email, payment and AI automations I built to solve them, with every step labelled built, planned or concept.";

export const Route = createFileRoute("/automation/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareTags("/automation", TITLE, DESC),
    ],
    links: [canonicalLink("/automation")],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              name: "CRM & automation case studies",
              url: absUrl("/automation"),
              author: { "@id": PERSON_ID },
              mainEntity: {
                "@type": "ItemList",
                itemListElement: automationCases.map((c, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  name: `${c.client}: ${c.problem}`,
                  url: absUrl(`/automation/${c.slug}`),
                })),
              },
            },
            breadcrumbLd([["Automation", "/automation"]]),
          ],
        }),
      },
    ],
  }),
  component: AutomationIndex,
});

function AutomationIndex() {
  return (
    <>
      <PageHero
        eyebrow="CRM & automation"
        title={
          <>
            Business problems, <em>solved with systems.</em>
          </>
        }
        intro="Websites are only half the job. These case studies show the forms, CRMs, payments and email automations I connected behind real client websites, and what each one was built to fix."
      >
        <div className="animate-rise mt-8" style={{ animationDelay: "220ms" }}>
          <StatusLegend />
        </div>
      </PageHero>
      <section className="container-x pb-24 md:pb-32">
        <div className="grid gap-5 md:grid-cols-2">
          {automationCases.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 2) * 80}>
              <AutomationCard c={c} />
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
