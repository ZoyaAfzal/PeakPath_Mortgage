import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/layout/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — PeakPath Mortgage" },
      { name: "description", content: "Answers to the most common questions about buying, refinancing, and choosing a loan in Colorado." },
      { property: "og:url", content: "/faq" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
  }),
  component: FaqPage,
});

const cats: Record<string, { q: string; a: string }[]> = {
  Buying: [
    { q: "How much do I really need for a down payment?", a: "As little as 3% for conventional, 3.5% for FHA, or 0% for VA/USDA. We'll match the loan to your savings." },
    { q: "What credit score do I need?", a: "FHA starts at 580 (sometimes 500), conventional at 620, VA flexible. Higher scores get better rates." },
    { q: "How long does pre-qualification take?", a: "About 15 minutes by phone. We can issue the letter same-day." },
    { q: "What's the difference between pre-qualified and pre-approved?", a: "Pre-qual is based on stated info; pre-approval includes verified docs and a credit pull. Both are useful." },
  ],
  Refinancing: [
    { q: "When does refinancing make sense?", a: "When your monthly savings divided by closing costs gives a break-even inside your time horizon — usually 24–36 months." },
    { q: "Can I refinance with low equity?", a: "Yes — FHA streamline and VA IRRRL allow refis with little or no equity verification." },
    { q: "How long does a refinance take?", a: "Typically 19–30 days from application to closing with PeakPath." },
    { q: "Will refinancing hurt my credit?", a: "A single hard pull dings 3–5 points, recovering within months. Rate-shopping inside 14 days counts as one inquiry." },
  ],
  "Loan Types": [
    { q: "Fixed vs adjustable — which is better?", a: "Fixed for 10+ year stays. ARM for 5–7 year horizons or when intro rate is significantly lower." },
    { q: "What is PMI?", a: "Private Mortgage Insurance — required when conventional down payment is under 20%. Removable at 20% equity." },
    { q: "Do you offer jumbo loans?", a: "Yes, up to $3M+ through multiple investors, with down payments from 10%." },
    { q: "What about non-QM and bank-statement loans?", a: "Yes — ideal for self-employed borrowers or non-traditional income. Let's talk." },
  ],
  Payments: [
    { q: "What's included in my monthly payment?", a: "Principal, interest, taxes, insurance (PITI) — plus PMI or HOA if applicable. We'll itemize on your Loan Estimate." },
    { q: "Can I pay extra to principal?", a: "Yes, anytime — and it shortens your loan significantly. We never charge prepayment penalties." },
    { q: "What happens if I can't make a payment?", a: "Call your servicer immediately. Forbearance, modification, and other options exist — and earlier is always better." },
  ],
};

function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Mortgage questions, answered."
        subtitle="Browse by category. If your question isn't here, please contact us."
        image="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1600&q=80"
        crumbs={[{ label: "Home", to: "/" }, { label: "FAQ" }]}
      />

      <section className="py-20 bg-background">
        <div className="container-x max-w-4xl">
          <Tabs defaultValue="Buying">
            <TabsList className="grid grid-cols-2 md:grid-cols-4 mb-8 w-full">
              {Object.keys(cats).map((c) => (
                <TabsTrigger key={c} value={c}>{c}</TabsTrigger>
              ))}
            </TabsList>
            {Object.entries(cats).map(([c, list]) => (
              <TabsContent key={c} value={c}>
                <Accordion type="single" collapsible className="space-y-3">
                  {list.map((f, i) => (
                    <AccordionItem key={i} value={`${c}-${i}`} className="bg-[color:var(--surface)] rounded-2xl border border-border px-5">
                      <AccordionTrigger className="text-left font-display text-lg text-primary hover:no-underline py-5">{f.q}</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground leading-relaxed pb-5">{f.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
