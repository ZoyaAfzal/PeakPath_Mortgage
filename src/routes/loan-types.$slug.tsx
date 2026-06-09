import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/button";
import { CTABanner } from "@/components/sections/CTABanner";
import { FadeInView } from "@/components/animations/FadeInView";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { loanTypes } from "./loan-types.index";
import { Check, X } from "lucide-react";

interface LoanDetail {
  intro: string;
  bullets: string[];
  pros: string[];
  cons: string[];
}

const details: Record<string, LoanDetail> = {
  conventional: {
    intro: "Conventional loans are the most common mortgage in America. They're not backed by a government agency - instead, they conform to Fannie Mae and Freddie Mac guidelines, which keeps them flexible and competitively priced.",
    bullets: ["As little as 3% down", "Loan limits up to $766,550 in most CO counties", "PMI removable at 20% equity", "Wide credit-score range (typically 620+)"],
    pros: ["Most competitive rates for strong credit", "PMI drops off automatically", "Fewer property restrictions"],
    cons: ["Higher down payment than government loans", "PMI required below 20% equity"],
  },
  fha: {
    intro: "FHA loans are insured by the Federal Housing Administration. They were built for first-time and credit-thin buyers and remain one of the most accessible paths into homeownership.",
    bullets: ["3.5% down with credit ≥ 580", "10% down with credit 500–579", "Gift funds allowed for full down payment", "Assumable by future buyers"],
    pros: ["Lowest credit requirements", "Generous debt-to-income limits", "Lower closing costs"],
    cons: ["Mortgage insurance for the loan's life (in most cases)", "Property condition standards stricter"],
  },
  va: {
    intro: "VA loans are guaranteed by the Department of Veterans Affairs. They're one of the most powerful loan products in the country and we're proud to originate them at no extra cost.",
    bullets: ["$0 down, no PMI ever", "Lower rates than conventional", "Lifetime benefit, reusable", "Funding fee may be waived for service-connected disability"],
    pros: ["Zero down, zero PMI", "Lower rates", "No prepayment penalty"],
    cons: ["Funding fee (1.25–3.3%)", "Primary residence only"],
  },
  usda: {
    intro: "USDA Rural Development loans offer zero-down financing in eligible areas which includes a surprising amount of Colorado, especially around Durango, Pagosa, and Bayfield.",
    bullets: ["0% down in eligible zones", "Income limits apply (typically 115% area median)", "30-year fixed only", "Guarantee fee 1% upfront + 0.35% annual"],
    pros: ["Zero down", "Competitive rates", "Low MI cost"],
    cons: ["Location restrictions", "Income limits"],
  },
  jumbo: {
    intro: "Jumbo loans exceed conforming loan limits, necessary for many homes in resort markets like Telluride, Aspen, and Crested Butte. We work with multiple jumbo investors to find the right structure.",
    bullets: ["Loan amounts up to $3M+", "Down payments from 10%", "Strong reserves required", "Interest-only options available"],
    pros: ["Finance luxury properties", "Flexible product structure", "Often competitive rates with strong files"],
    cons: ["Stricter credit & reserves", "More documentation"],
  },
  "fixed-rate": {
    intro: "A fixed-rate mortgage locks your interest rate for the entire loan term. Predictability is the product — your payment never changes.",
    bullets: ["15, 20, or 30-year terms most common", "Same principal & interest every month", "Best when rates are historically low", "Inflation hedge over decades"],
    pros: ["Total payment predictability", "Inflation protection", "Easy to budget"],
    cons: ["Higher initial rate than ARM", "Can't capture rate drops without refinancing"],
  },
  arm: {
    intro: "Adjustable-rate mortgages start with a lower fixed rate for a set period (5, 7, or 10 years), then adjust periodically based on an index.",
    bullets: ["Lower intro rate than fixed", "Rate caps protect against big swings", "Great for shorter-stay borrowers", "5/6, 7/6, 10/6 most common structures"],
    pros: ["Lower initial payment", "Save money if you'll move/refi within fixed period"],
    cons: ["Rate can rise after intro period", "Less predictable long-term"],
  },
  heloc: {
    intro: "A Home Equity Line of Credit is a revolving line like a credit card, secured by your home's equity. Draw what you need, pay interest only on what you use.",
    bullets: ["Variable interest rate", "10-year draw, 20-year repayment typical", "Interest may be tax-deductible (consult CPA)", "No closing on funds you don't use"],
    pros: ["Flexible access to equity", "Lower rates than unsecured debt"],
    cons: ["Variable rate exposure", "Secured by your home"],
  },
};

export const Route = createFileRoute("/loan-types/$slug")({
  loader: ({ params }) => {
    const lt = loanTypes.find((l) => l.slug === params.slug);
    if (!lt) throw notFound();
    return { lt };
  },
  head: ({ params, loaderData }) => ({
    meta: [
      { title: `${loaderData?.lt.name ?? "Loan"} — PeakPath Mortgage` },
      { name: "description", content: loaderData?.lt.tagline ?? "" },
      { property: "og:url", content: `/loan-types/${params.slug}` },
    ],
    links: [{ rel: "canonical", href: `/loan-types/${params.slug}` }],
  }),
  component: LoanDetailPage,
  notFoundComponent: () => (
    <div className="min-h-screen pt-32 container-x">
      <h1 className="font-display text-4xl">Loan type not found</h1>
      <Link to="/loan-types" className="text-accent">← Back to loan types</Link>
    </div>
  ),
  errorComponent: () => <div className="pt-32 container-x">Something went wrong.</div>,
});

function LoanDetailPage() {
  const { lt } = Route.useLoaderData();
  const d = details[lt.slug];

  return (
    <>
      <PageHero
        eyebrow={lt.name}
        title={lt.tagline}
        subtitle={`Best for: ${lt.best}`}
        image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80"
        crumbs={[{ label: "Home", to: "/" }, { label: "Loan Types", to: "/loan-types" }, { label: lt.name }]}
      />

      <section className="py-20 bg-background">
        <div className="container-x grid lg:grid-cols-[1.4fr_1fr] gap-12">
          <FadeInView>
            <p className="text-lg text-foreground leading-relaxed">{d.intro}</p>

            <h2 className="font-display text-2xl text-primary mt-10 mb-4">Key features</h2>
            <ul className="space-y-2">
              {d.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-[color:var(--gold)] shrink-0" /> {b}</li>
              ))}
            </ul>

            <h2 className="font-display text-2xl text-primary mt-10 mb-4">Pros & cons</h2>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-primary">Pros</TableHead>
                  <TableHead className="text-primary">Cons</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {Array.from({ length: Math.max(d.pros.length, d.cons.length) }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell>{d.pros[i] && <span className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> {d.pros[i]}</span>}</TableCell>
                    <TableCell>{d.cons[i] && <span className="flex items-center gap-2"><X className="h-4 w-4 text-accent" /> {d.cons[i]}</span>}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </FadeInView>

          <FadeInView direction="left">
            <div className="sticky top-28 bg-[color:var(--surface)] rounded-2xl p-8 border border-border">
              <h3 className="font-display text-2xl text-primary mb-3">Ready to explore {lt.name}?</h3>
              <p className="text-muted-foreground mb-6">Free 15-minute consult. No credit pull.</p>
              <div className="flex flex-col gap-3">
                <Button variant="brand" asChild><Link to="/contact">Apply Now</Link></Button>
                <Button variant="brandOutline" asChild><Link to="/calculators">Estimate Payment</Link></Button>
              </div>
            </div>
          </FadeInView>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
