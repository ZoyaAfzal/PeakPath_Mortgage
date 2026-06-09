import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageHero } from "@/components/layout/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { ArrowRight } from "lucide-react";

export const loanTypes = [
  { slug: "conventional", name: "Conventional", tagline: "The flexible workhorse - 3% down possible.", best: "Buyers with 620+ credit and steady income." },
  { slug: "fha", name: "FHA", tagline: "3.5% down. Credit-friendly. Government-backed.", best: "First-time buyers and borrowers with thinner credit." },
  { slug: "va", name: "VA", tagline: "0% down, no PMI, lifetime benefit.", best: "Active military, veterans, and qualifying spouses." },
  { slug: "usda", name: "USDA", tagline: "0% down in eligible rural areas.", best: "Buyers in qualifying Colorado towns and counties." },
  { slug: "jumbo", name: "Jumbo", tagline: "Above conforming limits with custom underwriting.", best: "Luxury & mountain-resort property buyers." },
  { slug: "fixed-rate", name: "Fixed Rate", tagline: "Same payment for the life of the loan.", best: "Long-term homeowners planning to stay 10+ years." },
  { slug: "arm", name: "Adjustable Rate (ARM)", tagline: "Lower intro rate, adjusts on a schedule.", best: "Buyers planning to move or refi within 5–7 years." },
  { slug: "heloc", name: "HELOC", tagline: "Revolving line of credit against your equity.", best: "Homeowners funding projects over time." },
];

export const Route = createFileRoute("/loan-types/")({
  head: () => ({
    meta: [
      { title: "Loan Types — PeakPath Mortgage" },
      { name: "description", content: "Conventional, FHA, VA, USDA, jumbo, ARM, fixed-rate, HELOC. Compare every loan program PeakPath Mortgage offers." },
      { property: "og:url", content: "/loan-types" },
    ],
    links: [{ rel: "canonical", href: "/loan-types" }],
  }),
  component: LoanTypesPage,
});

function LoanTypesPage() {
  return (
    <>
      <PageHero
        eyebrow="Loan programs"
        title="Compare every loan we offer."
        subtitle="Eight core programs, dozens of variations. We'll match the right one to your situation in a single conversation."
        image="https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=1600&q=80"
        crumbs={[{ label: "Home", to: "/" }, { label: "Loan Types" }]}
      />

      <section className="py-20 bg-background">
        <div className="container-x">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {loanTypes.map((l) => (
              <motion.div
                key={l.slug}
                variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
                whileHover={{ y: -4 }}
              >
                <Link
                  to="/loan-types/$slug"
                  params={{ slug: l.slug }}
                  className="block h-full rounded-2xl p-7 bg-[color:var(--surface)] border border-border hover:border-primary hover:shadow-xl transition-all group"
                >
                  <h3 className="font-display text-2xl text-primary">{l.name}</h3>
                  <p className="text-muted-foreground mt-2">{l.tagline}</p>
                  <div className="text-xs uppercase tracking-wider text-accent mt-5 mb-1">Best for</div>
                  <div className="text-sm text-foreground/80">{l.best}</div>
                  <div className="mt-5 inline-flex items-center gap-2 text-primary font-semibold text-sm">
                    Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
