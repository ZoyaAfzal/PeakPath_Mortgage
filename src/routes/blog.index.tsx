import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageHero } from "@/components/layout/PageHero";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

export const posts = [
  { slug: "fedwatch-update", title: "FedWatch Update: Navigating the Fed's Monetary Policy", excerpt: "What the latest FOMC decision means for mortgage rates this quarter.", img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80", cat: "Market", date: "May 28, 2026", author: "Jamie Lawson" },
  { slug: "when-to-refinance", title: "When Should You Refinance?", excerpt: "The break-even rule of thumb and the three times it's wrong.", img: "https://images.unsplash.com/photo-1560520031-3a4dc4e9de0c?w=1200&q=80", cat: "Guide", date: "May 14, 2026", author: "Riley Chen" },
  { slug: "fed-watch", title: "Fed Watch: How It Impacts Your Finances", excerpt: "From mortgages to credit cards: a plain-English breakdown.", img: "https://images.unsplash.com/photo-1554475901-4538ddfbccc2?w=1200&q=80", cat: "Economy", date: "Apr 30, 2026", author: "Jamie Lawson" },
  { slug: "mortgage-types", title: "Mortgage Types Explained", excerpt: "Conventional, FHA, VA, USDA, Jumbo, ARM - which fits your story?", img: "https://images.unsplash.com/photo-1448630360428-65456885c650?w=1200&q=80", cat: "Education", date: "Apr 16, 2026", author: "Sara Park" },
  { slug: "first-time-buyer-mistakes", title: "5 Mistakes First-Time Buyers Make", excerpt: "Avoid these costly missteps before you write your first offer.", img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80", cat: "Guide", date: "Apr 02, 2026", author: "Riley Chen" },
  { slug: "colorado-market-2026", title: "Colorado Housing Market: 2026 Outlook", excerpt: "Inventory, rates, and what to expect across the western slope.", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80", cat: "Market", date: "Mar 22, 2026", author: "Sara Park" },
];

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog — PeakPath Mortgage" },
      { name: "description", content: "Mortgage market insights, refinance guides, and home-buying education from Durango's local lender." },
      { property: "og:url", content: "/blog" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <>
      <PageHero
        eyebrow="The PeakPath Journal"
        title="Mortgage news, in plain English."
        subtitle="Market updates, rate analysis, and education from our team."
        image="https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1600&q=80"
        crumbs={[{ label: "Home", to: "/" }, { label: "Blog" }]}
      />

      <section className="py-20 bg-background">
        <div className="container-x">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {posts.map((p) => (
              <motion.article
                key={p.slug}
                variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
                whileHover={{ y: -6 }}
                className="rounded-2xl overflow-hidden bg-card border border-border shadow-sm hover:shadow-2xl transition-all group flex flex-col"
              >
                <Link to="/blog/$slug" params={{ slug: p.slug }} className="flex flex-col h-full">
                  <div className="aspect-[16/10] overflow-hidden shrink-0">
                    <img src={p.img} alt={p.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge className="bg-primary/10 text-primary hover:bg-primary/15">{p.cat}</Badge>
                      <span className="text-xs text-muted-foreground">{p.date}</span>
                    </div>
                    <h3 className="font-display text-xl text-primary leading-tight mb-2 line-clamp-2 min-h-[3.5rem]">{p.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{p.excerpt}</p>
                    <span className="inline-flex items-center gap-1 text-accent font-semibold text-sm mt-auto">
                      Read article <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
