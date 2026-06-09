import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Home, RefreshCw, Banknote } from "lucide-react";
import { FadeInView } from "@/components/animations/FadeInView";

const services = [
  {
    icon: Home,
    title: "Purchase",
    desc: "Whether it's your first home or your fifth, we'll guide you through every step with clarity and care.",
    to: "/purchase",
    cta: "Learn Cost Analysis",
  },
  {
    icon: RefreshCw,
    title: "Refinance",
    desc: "Lower your rate, shorten your term, or change loan products to fit where life is taking you next.",
    to: "/refinance",
    cta: "Learn Cost Analysis",
  },
  {
    icon: Banknote,
    title: "Refinance Cash Out",
    desc: "Tap your home's equity for renovations, education, or consolidating higher-interest debt.",
    to: "/refinance-cashout",
    cta: "Learn Cost Analysis",
  },
];

export function ServiceCards() {
  return (
    <section className="py-24 bg-background">
      <div className="container-x">
        <FadeInView>
          <div className="max-w-2xl mb-14">
            <span className="label-eyebrow text-accent">What we do</span>
            <h2 className="font-display text-4xl md:text-5xl mt-3 text-primary">Lending built around your life.</h2>
          </div>
        </FadeInView>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
          className="grid md:grid-cols-3 gap-6"
        >
          {services.map((s) => (
            <motion.div
              key={s.title}
              variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="group relative bg-card rounded-2xl p-8 border border-border shadow-sm hover:shadow-2xl transition-all overflow-hidden"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-300" />
              <div className="grid place-items-center h-14 w-14 rounded-2xl bg-primary/10 text-primary mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-2xl text-primary mb-3">{s.title}</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">{s.desc}</p>
              <Link
                to={s.to}
                className="inline-flex items-center gap-2 text-accent font-semibold text-sm group/link"
              >
                {s.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
