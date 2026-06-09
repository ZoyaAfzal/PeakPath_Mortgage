import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { FadeInView } from "@/components/animations/FadeInView";

const articles = [
  {
    title: "FedWatch Update: Navigating the Fed's Monetary Policy",
    excerpt: "What the latest FOMC decision means for mortgage rates this quarter.",
    img: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    cat: "Market",
    slug: "fedwatch-update",
  },
  {
    title: "When Should You Refinance?",
    excerpt: "The break-even rule of thumb and the three times it's wrong.",
    img: "https://images.unsplash.com/photo-1560520031-3a4dc4e9de0c?w=800&q=80",
    cat: "Guide",
    slug: "when-to-refinance",
  },
  {
    title: "Fed Watch: How It Impacts Your Finances",
    excerpt: "From mortgages to credit cards: a plain-English breakdown.",
    img: "https://images.pexels.com/photos/7821730/pexels-photo-7821730.jpeg?w=800&q=80",
    cat: "Economy",
    slug: "fed-watch",
  },
  {
    title: "Mortgage Types Explained",
    excerpt: "Conventional, FHA, VA, USDA, Jumbo, ARM - which fits your story?",
    img: "https://images.unsplash.com/photo-1448630360428-65456885c650?w=800&q=80",
    cat: "Education",
    slug: "mortgage-types",
  },
];

export function NewsSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container-x">
        <FadeInView>
          <div className="flex items-end justify-between flex-wrap gap-4 mb-14">
            <div className="max-w-2xl">
              <span className="label-eyebrow text-accent">Good measure in the news</span>
              <h2 className="font-display text-4xl md:text-5xl text-primary mt-3 leading-tight">Insights from the desk.</h2>
            </div>
            <Link to="/blog" className="inline-flex items-center gap-2 text-primary font-semibold hover:text-accent transition-colors">
              See more <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </FadeInView>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {articles.map((a) => (
            <motion.article
              key={a.slug}
              variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
              whileHover={{ y: -6 }}
              className="group rounded-2xl overflow-hidden bg-card border border-border shadow-sm hover:shadow-2xl transition-all flex flex-col"
            >
              <Link to="/blog/$slug" params={{ slug: a.slug }} className="flex flex-col h-full">
                <div className="aspect-[16/11] overflow-hidden shrink-0">
                  <img src={a.img} alt={a.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/15 mb-3 w-fit">{a.cat}</Badge>
                  <h3 className="font-display text-xl text-primary leading-tight mb-2 line-clamp-2 min-h-[3.5rem]">{a.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{a.excerpt}</p>
                  <span className="inline-flex items-center gap-1 text-accent font-semibold text-sm mt-auto">
                    Read more <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
