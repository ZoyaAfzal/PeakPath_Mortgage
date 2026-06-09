import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Calculator, GitCompare, HelpCircle } from "lucide-react";
import { FadeInView } from "@/components/animations/FadeInView";

const resources = [
  { icon: GitCompare, title: "Compare Loans", desc: "Side-by-side comparison of every program we offer.", to: "/loan-types", cta: "Compare Loans" },
  { icon: Calculator, title: "Calculators", desc: "Estimate payments, refinance savings, and affordability.", to: "/calculators", cta: "Run Numbers" },
  { icon: HelpCircle, title: "Questions & Answers", desc: "Honest answers to the questions buyers actually ask.", to: "/faq", cta: "Browse FAQs" },
];

export function MortgageResources() {
  return (
    <section className="py-24 bg-[color:var(--surface)]">
      <div className="container-x">
        <FadeInView>
          <div className="max-w-2xl mb-14">
            <span className="label-eyebrow text-accent">Mortgage Resources</span>
            <h2 className="font-display text-4xl md:text-5xl text-primary mt-3 leading-tight">Tools to make smart decisions.</h2>
          </div>
        </FadeInView>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          className="grid md:grid-cols-3 gap-6"
        >
          {resources.map((r) => (
            <motion.div
              key={r.title}
              variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
              whileHover={{ y: -8 }}
              className="group bg-card rounded-2xl p-8 shadow-sm hover:shadow-2xl transition-shadow border border-border"
            >
              <motion.div
                whileHover={{ rotate: 10 }}
                className="grid place-items-center h-14 w-14 rounded-2xl bg-[color:var(--gold)]/15 text-[color:var(--gold)] mb-5"
              >
                <r.icon className="h-6 w-6" />
              </motion.div>
              <h3 className="font-display text-2xl text-primary mb-3">{r.title}</h3>
              <p className="text-muted-foreground mb-6">{r.desc}</p>
              <Link to={r.to} className="inline-flex items-center gap-2 text-accent font-semibold text-sm">
                {r.cta} <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
