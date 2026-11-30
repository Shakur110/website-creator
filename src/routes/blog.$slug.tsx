import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { CtaBand } from "@/components/site/parts";
import {
  PostBody,
  PostCard,
  PostCover,
  PostMeta,
  ShareButtons,
  TableOfContents,
} from "@/components/site/blog";
import { getPost, publishedPosts, readingTime } from "@/lib/posts";
import {
  absUrl,
  breadcrumbLd,
  canonicalLink,
  OG_IMAGE,
  PERSON_ID,
  shareTags,
  WEBSITE_ID,
} from "@/lib/seo";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    const others = publishedPosts().filter((p) => p.slug !== post.slug);
    // Prefer related posts from the same category, then the newest others.
    const more = [
      ...others.filter((p) => p.category === post.category),
      ...others.filter((p) => p.category !== post.category),
    ].slice(0, 2);
    return { post, more };
  },
  head: ({ loaderData }) => {
    const post = loaderData?.post;
    if (!post)
      return {
        meta: [
          { title: "Article not found — Onjoko Tunde" },
          { name: "robots", content: "noindex" },
        ],
      };
    return {
      meta: [
        { title: `${post.title} | Onjoko Tunde` },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt },
        { property: "og:type", content: "article" },
        { property: "article:published_time", content: post.date },
        { name: "twitter:card", content: "summary_large_image" },
        { property: "article:author", content: "Onjoko Tunde" },
        { property: "article:section", content: post.category },
        ...shareTags(`/blog/${post.slug}`, post.title, post.excerpt),
      ],
      links: [canonicalLink(`/blog/${post.slug}`)],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BlogPosting",
                "@id": `${absUrl(`/blog/${post.slug}`)}#article`,
                mainEntityOfPage: absUrl(`/blog/${post.slug}`),
                headline: post.title,
                description: post.excerpt,
                abstract: post.excerpt,
                datePublished: post.date,
                dateModified: post.date,
                inLanguage: "en",
                articleSection: post.category,
                timeRequired: `PT${readingTime(post)}M`,
                image: post.cover ? absUrl(post.cover) : OG_IMAGE,
                author: {
                  "@id": PERSON_ID,
                  "@type": "Person",
                  name: "Onjoko Tunde",
                  url: absUrl("/"),
                },
                publisher: { "@id": PERSON_ID },
                isPartOf: { "@id": WEBSITE_ID },
                speakable: {
                  "@type": "SpeakableSpecification",
                  cssSelector: ["h1", "[data-summary]"],
                },
              },
              breadcrumbLd([
                ["Blog", "/blog"],
                [post.title, `/blog/${post.slug}`],
              ]),
            ],
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="container-x pb-40 pt-48">
      <h1 className="display text-5xl">Article not found.</h1>
      <Link to="/blog" className="btn btn-primary mt-8">
        Back to the blog
      </Link>
    </div>
  ),
  component: Article,
});

function Article() {
  const { post, more } = Route.useLoaderData();
  return (
    <>
      <article>
        <header className="container-x pt-32 md:pt-40">
          <div className="mx-auto max-w-3xl">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-brand-ink"
            >
              <ArrowLeft className="h-4 w-4" /> All articles
            </Link>
            <p className="eyebrow mt-10">{post.category}</p>
            <h1 className="display mt-4 text-4xl md:text-6xl">{post.title}</h1>
            <p data-summary className="mt-6 text-xl leading-relaxed text-muted-foreground">
              {post.excerpt}
            </p>
            <div className="mt-8 flex items-center gap-3 border-t border-border pt-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-sm font-bold text-primary-foreground">
                OT
              </span>
              <div>
                <p className="text-sm font-semibold">Onjoko Tunde</p>
                <PostMeta post={post} />
              </div>
            </div>
          </div>
          <div className="mx-auto mt-12 aspect-[16/9] max-w-5xl overflow-hidden rounded-[1.5rem]">
            <PostCover post={post} />
          </div>
        </header>
        <div className="container-x py-16 md:py-20">
          <div className="mx-auto max-w-[42rem]">
            <div className="mb-10">
              <TableOfContents blocks={post.body} />
            </div>
            <PostBody blocks={post.body} />
            <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-border pt-8">
              <ShareButtons title={post.title} />
              <Link to="/blog" className="text-sm font-semibold text-brand-ink hover:underline">
                More articles
              </Link>
            </div>
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section className="container-x border-t border-border pt-16 md:pt-20">
          <h2 className="display text-3xl md:text-4xl">Keep reading</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {more.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      )}
      <CtaBand
        title={
          <>
            Want this done <em>for you?</em>
          </>
        }
        copy="Tell me about your business and I'll recommend the right platform and plan for your website."
      />
    </>
  );
}
