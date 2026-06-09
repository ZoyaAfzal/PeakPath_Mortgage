import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/button";
import { CTABanner } from "@/components/sections/CTABanner";
import { FadeInView } from "@/components/animations/FadeInView";
import { TrendingDown, Clock, Wallet } from "lucide-react";

export const Route = createFileRoute("/refinance")({
  head: () => ({
    meta: [
      { title: "Refinance — PeakPath Mortgage" },
      { name: "description", content: "Lower your rate or shorten your term. See if refinancing your Colorado home makes sense — in plain English." },
      { property: "og:title", content: "Refinance — PeakPath" },
      { property: "og:url", content: "/refinance" },
    ],
    links: [{ rel: "canonical", href: "/refinance" }],
  }),
  component: RefiPage,
});

const reasons = [
  { icon: TrendingDown, t: "Lower Your Rate", d: "If rates dropped 0.75%+ since you closed, refinancing typically pays back inside 24 months." },
  { icon: Clock, t: "Shorten Your Term", d: "Roll a 30-year into a 15 or 20. Same payment, decades less interest." },
  { icon: Wallet, t: "Drop PMI", d: "Hit 20% equity? We can remove mortgage insurance — sometimes without a full refinance." },
];

function RefiPage() {
  return (
    <>
      <PageHero
        eyebrow="Refinance"
        title="Refinance when it actually saves you money."
        subtitle="We run the full break-even analysis up front. If refinancing doesn't beat your current loan inside 36 months, we'll tell you so."
        image="https://images.unsplash.com/photo-1560520031-3a4dc4e9de0c?w=1600&q=80"
        crumbs={[{ label: "Home", to: "/" }, { label: "Refinance" }]}
      />

      <section className="py-20 bg-background">
        <div className="container-x">
          <div className="grid md:grid-cols-3 gap-6">
            {reasons.map((r) => (
              <FadeInView key={r.t}>
                <div className="bg-card rounded-2xl p-7 border border-border shadow-sm h-full">
                  <div className="grid place-items-center h-12 w-12 rounded-2xl bg-primary/10 text-primary mb-4">
                    <r.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-xl text-primary mb-2">{r.t}</h3>
                  <p className="text-muted-foreground">{r.d}</p>
                </div>
              </FadeInView>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[color:var(--surface)]">
        <div className="container-x grid lg:grid-cols-2 gap-12 items-center">
          <FadeInView>
            <span className="label-eyebrow text-accent">Cost analysis</span>
            <h2 className="font-display text-4xl text-primary mt-3 mb-5">The break-even math.</h2>
            <p className="text-muted-foreground mb-6">
              Refinance costs typically run 2–4% of the loan amount. Divide that by your monthly savings to get your break-even in months. Plan to be in the home longer? Refinance.
            </p>
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><div className="text-muted-foreground text-xs uppercase">Closing costs</div><div className="font-display text-2xl text-primary">$6,400</div></div>
                <div><div className="text-muted-foreground text-xs uppercase">Monthly savings</div><div className="font-display text-2xl text-primary">$320</div></div>
                <div className="col-span-2 pt-3 border-t border-border"><div className="text-muted-foreground text-xs uppercase">Break-even</div><div className="font-display text-3xl text-accent">20 months</div></div>
              </div>
            </div>
            <Button variant="brand" size="lg" className="mt-6" asChild><Link to="/calculators">Run My Numbers</Link></Button>
          </FadeInView>
          <FadeInView direction="left">
            <img src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900&q=80" alt="Reviewing refinance options" className="rounded-2xl shadow-xl w-full h-[460px] object-cover" />
          </FadeInView>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
