import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { posts } from "./blog.index";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CTABanner } from "@/components/sections/CTABanner";
import { FadeInView } from "@/components/animations/FadeInView";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    const related = posts.filter((p) => p.slug !== params.slug).slice(0, 3);
    return { post, related };
  },
  head: ({ params, loaderData }) => ({
    meta: [
      { title: `${loaderData?.post.title ?? "Article"} — PeakPath` },
      { name: "description", content: loaderData?.post.excerpt ?? "" },
      { property: "og:title", content: loaderData?.post.title ?? "" },
      { property: "og:description", content: loaderData?.post.excerpt ?? "" },
      { property: "og:type", content: "article" },
      { property: "og:image", content: loaderData?.post.img ?? "" },
      { property: "og:url", content: `/blog/${params.slug}` },
    ],
    links: [{ rel: "canonical", href: `/blog/${params.slug}` }],
    scripts: loaderData
      ? [{
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: loaderData.post.title,
            image: loaderData.post.img,
            datePublished: loaderData.post.date,
            author: { "@type": "Person", name: loaderData.post.author },
          }),
        }]
      : [],
  }),
  component: PostPage,
  notFoundComponent: () => (
    <div className="min-h-screen pt-32 container-x">
      <h1 className="font-display text-4xl">Article not found</h1>
      <Link to="/blog" className="text-accent">← Back to blog</Link>
    </div>
  ),
  errorComponent: () => <div className="pt-32 container-x">Something went wrong.</div>,
});

function PostPage() {
  const { post, related } = Route.useLoaderData();

  return (
    <>
      <section className="relative pt-32 pb-16 bg-primary text-white overflow-hidden">
        <img src={post.img} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/90 to-primary" />
        <div className="container-x relative z-10 max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-2 text-white/80 hover:text-[color:var(--gold)] text-sm mb-6">
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </Link>
          <Badge className="bg-[color:var(--gold)] text-primary mb-4">{post.cat}</Badge>
          <h1 className="font-display text-4xl md:text-5xl leading-tight">{post.title}</h1>
          <div className="mt-5 text-white/70 text-sm">By {post.author} · {post.date}</div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container-x grid lg:grid-cols-[1fr_280px] gap-12 max-w-5xl">
          <FadeInView>
            <article className="prose prose-lg max-w-none">
              <img src={post.img} alt={post.title} className="rounded-2xl w-full h-80 object-cover mb-8" />
              <p className="text-xl text-foreground leading-relaxed">{post.excerpt}</p>
              <h2 className="font-display text-3xl text-primary mt-10 mb-4">The headline</h2>
              <p className="text-foreground leading-relaxed">
                Markets move on expectations, not surprises. When the Fed signals direction weeks before they act, mortgage rates often move ahead of the announcement. Understanding the signal, not just the act - is how you time a refinance.
              </p>
              <blockquote className="border-l-4 border-[color:var(--gold)] pl-6 py-2 my-8 italic text-xl text-primary font-display">
                "The best time to refinance is the day your break-even math works, not the day rates hit a headline number."
              </blockquote>
              <h2 className="font-display text-3xl text-primary mt-10 mb-4">What this means for you</h2>
              <p className="text-foreground leading-relaxed">
                For most Colorado homeowners, the practical takeaway is straightforward: if your current rate is 0.75%+ above today's market and you plan to stay in the home for 3+ more years, the math probably works. Call us, we'll run it for free.
              </p>
              <h2 className="font-display text-3xl text-primary mt-10 mb-4">Three things to watch next</h2>
              <ul className="text-foreground space-y-2">
                <li>The next FOMC meeting and dot-plot revisions</li>
                <li>10-year Treasury yield as a leading indicator</li>
                <li>MBS spreads tightening (or widening)</li>
              </ul>
            </article>
          </FadeInView>

          <FadeInView direction="left">
            <aside className="sticky top-28">
              <div className="bg-[color:var(--surface)] rounded-2xl p-6 border border-border">
                <h3 className="font-display text-lg text-primary mb-4">Related articles</h3>
                <ul className="space-y-4">
                  {related.map((r: typeof posts[number]) => (
                    <li key={r.slug}>
                      <Link to="/blog/$slug" params={{ slug: r.slug }} className="block group">
                        <div className="text-xs text-accent uppercase tracking-wider mb-1">{r.cat}</div>
                        <div className="font-semibold text-primary text-sm leading-snug group-hover:text-accent">{r.title}</div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 bg-primary text-white rounded-2xl p-6">
                <h3 className="font-display text-xl mb-2">Ready to refinance?</h3>
                <p className="text-white/75 text-sm mb-4">Talk to a local expert today.</p>
                <Button variant="accent" className="w-full" asChild><Link to="/contact">Contact us</Link></Button>
              </div>
            </aside>
          </FadeInView>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
