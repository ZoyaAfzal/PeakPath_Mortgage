import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/button";
import { CTABanner } from "@/components/sections/CTABanner";
import { FadeInView } from "@/components/animations/FadeInView";
import { Hammer, GraduationCap, CreditCard } from "lucide-react";

export const Route = createFileRoute("/refinance-cashout")({
  head: () => ({
    meta: [
      { title: "Cash-Out Refinance — PeakPath Mortgage" },
      { name: "description", content: "Tap your home's equity for renovations, education, or debt consolidation with a cash-out refinance." },
      { property: "og:url", content: "/refinance-cashout" },
    ],
    links: [{ rel: "canonical", href: "/refinance-cashout" }],
  }),
  component: CashOutPage,
});

const uses = [
  { icon: Hammer, t: "Home Improvements", d: "Kitchen remodel, ADU build, energy upgrades, increase value while you live there." },
  { icon: CreditCard, t: "Debt Consolidation", d: "Pay off 24% APR credit cards with mortgage-rate equity. Math usually wins big." },
  { icon: GraduationCap, t: "Education", d: "Cover tuition without taking on private student loans at higher rates." },
];

function CashOutPage() {
  return (
    <>
      <PageHero
        eyebrow="Cash-out refinance"
        title="Put your home's equity to work."
        subtitle="A cash-out refi replaces your existing loan with a larger one, and you pocket the difference. Most lenders allow up to 80% LTV."
        image="https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=1600&q=80"
        crumbs={[{ label: "Home", to: "/" }, { label: "Cash-Out Refi" }]}
      />

      <section className="py-20 bg-background">
        <div className="container-x">
          <FadeInView>
            <div className="max-w-2xl mb-12">
              <span className="label-eyebrow text-accent">Smart uses</span>
              <h2 className="font-display text-4xl text-primary mt-3">When cash-out makes sense.</h2>
            </div>
          </FadeInView>

          <div className="grid md:grid-cols-3 gap-6">
            {uses.map((u) => (
              <FadeInView key={u.t}>
                <div className="rounded-2xl p-7 bg-[color:var(--surface)] border border-border h-full">
                  <div className="grid place-items-center h-12 w-12 rounded-2xl bg-[color:var(--gold)]/15 text-[color:var(--gold)] mb-4">
                    <u.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-xl text-primary mb-2">{u.t}</h3>
                  <p className="text-muted-foreground">{u.d}</p>
                </div>
              </FadeInView>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button variant="brand" size="lg" asChild><Link to="/contact">Talk to an expert</Link></Button>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
