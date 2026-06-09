import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/button";
import { CTABanner } from "@/components/sections/CTABanner";
import { FadeInView } from "@/components/animations/FadeInView";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/purchase")({
  head: () => ({
    meta: [
      { title: "Purchase Loans — PeakPath Mortgage" },
      { name: "description", content: "Buying a home in Colorado? Get pre-qualified in 15 minutes with a local mortgage broker." },
      { property: "og:title", content: "Purchase Loans — PeakPath" },
      { property: "og:url", content: "/purchase" },
    ],
    links: [{ rel: "canonical", href: "/purchase" }],
  }),
  component: PurchasePage,
});

const steps = [
  { n: "01", t: "Get Pre-Qualified", d: "15-minute call. We review income, assets, and credit to give you a real, written pre-qual." },
  { n: "02", t: "Shop With Confidence", d: "Your pre-qual letter makes offers competitive. We can re-issue with custom amounts on demand." },
  { n: "03", t: "Lock & Underwrite", d: "Once under contract, we lock your rate and run underwriting in-house, often in under two weeks." },
  { n: "04", t: "Close & Move In", d: "Sign at our office or your kitchen table. Most closings happen 21–28 days from contract." },
];

const costs = [
  { l: "Loan origination", v: "0.5% – 1%" },
  { l: "Appraisal", v: "$550 – $750" },
  { l: "Title insurance", v: "~0.5% of price" },
  { l: "Recording & transfer", v: "$200 – $500" },
  { l: "Prepaid taxes / insurance", v: "Varies" },
];

function PurchasePage() {
  return (
    <>
      <PageHero
        eyebrow="Purchase"
        title="Your home, financed by someone who lives down the street."
        subtitle="From first-time-buyer FHA loans to jumbo financing for your dream property, we structure every purchase loan to fit your life, not the other way around."
        image="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1600&q=80"
        crumbs={[{ label: "Home", to: "/" }, { label: "Purchase" }]}
      />

      <section className="py-20 bg-background">
        <div className="container-x grid lg:grid-cols-2 gap-12">
          <FadeInView>
            <span className="label-eyebrow text-accent">How it works</span>
            <h2 className="font-display text-4xl text-primary mt-3 mb-8">A simple 4-step path home.</h2>
            <div className="space-y-6">
              {steps.map((s) => (
                <div key={s.n} className="flex gap-5">
                  <div className="font-display text-3xl text-[color:var(--gold)] font-bold w-14 shrink-0">{s.n}</div>
                  <div>
                    <h3 className="font-display text-xl text-primary mb-1">{s.t}</h3>
                    <p className="text-muted-foreground">{s.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeInView>

          <FadeInView direction="left">
            <div className="bg-[color:var(--surface)] rounded-2xl p-8 border border-border">
              <span className="label-eyebrow text-accent">Cost analysis</span>
              <h3 className="font-display text-2xl text-primary mt-2 mb-6">Typical closing costs</h3>
              <ul className="divide-y divide-border">
                {costs.map((c) => (
                  <li key={c.l} className="flex justify-between py-3">
                    <span className="text-foreground">{c.l}</span>
                    <span className="font-semibold text-primary">{c.v}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-muted-foreground mt-4">Estimates only, your loan officer will provide a Loan Estimate within 3 business days of application.</p>
              <div className="mt-6 flex gap-3">
                <Button variant="brand" asChild><Link to="/contact">Get Pre-Qualified</Link></Button>
                <Button variant="brandOutline" asChild><Link to="/calculators">Run Numbers</Link></Button>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-primary/15 p-6 bg-primary/5">
              <h4 className="font-display text-lg text-primary mb-3">First-time buyer perks</h4>
              <ul className="space-y-2 text-sm">
                {["3% down conventional", "FHA 3.5% down with credit ≥ 580", "CHFA down-payment assistance", "Lender credits available"].map((x) => (
                  <li key={x} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> {x}</li>
                ))}
              </ul>
            </div>
          </FadeInView>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
