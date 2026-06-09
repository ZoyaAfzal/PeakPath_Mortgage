import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FadeInView } from "@/components/animations/FadeInView";

export const Route = createFileRoute("/calculators")({
  head: () => ({
    meta: [
      { title: "Mortgage Calculators — PeakPath" },
      { name: "description", content: "Free mortgage payment, refinance break-even, and affordability calculators." },
      { property: "og:url", content: "/calculators" },
    ],
    links: [{ rel: "canonical", href: "/calculators" }],
  }),
  component: CalcPage,
});

function fmt(n: number) { return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }); }
function pmt(principal: number, annualRate: number, months: number) {
  const r = annualRate / 100 / 12;
  if (r === 0) return principal / months;
  return (principal * r) / (1 - Math.pow(1 + r, -months));
}

function CalcPage() {
  return (
    <>
      <PageHero
        eyebrow="Calculators"
        title="Run the numbers before you call."
        subtitle="Free, no signup. Numbers update live as you adjust."
        image="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1600&q=80"
        crumbs={[{ label: "Home", to: "/" }, { label: "Calculators" }]}
      />

      <section className="py-20 bg-[color:var(--surface)]">
        <div className="container-x max-w-4xl">
          <FadeInView>
            <Tabs defaultValue="payment">
              <TabsList className="grid grid-cols-3 w-full mb-8">
                <TabsTrigger value="payment">Payment</TabsTrigger>
                <TabsTrigger value="refinance">Refi Break-even</TabsTrigger>
                <TabsTrigger value="affordability">Affordability</TabsTrigger>
              </TabsList>
              <TabsContent value="payment"><PaymentCalc /></TabsContent>
              <TabsContent value="refinance"><RefiCalc /></TabsContent>
              <TabsContent value="affordability"><AffordCalc /></TabsContent>
            </Tabs>
          </FadeInView>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

function PaymentCalc() {
  const [price, setPrice] = useState(550000);
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(6.5);
  const [term, setTerm] = useState(30);

  const result = useMemo(() => {
    const loan = price * (1 - down / 100);
    const monthly = pmt(loan, rate, term * 12);
    return { loan, monthly };
  }, [price, down, rate, term]);

  return (
    <div className="bg-card rounded-2xl p-8 border border-border shadow-sm">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Field label={`Home Price: ${fmt(price)}`}>
            <Slider value={[price]} min={100000} max={2000000} step={5000} onValueChange={(v) => setPrice(v[0])} />
          </Field>
          <Field label={`Down Payment: ${down}% (${fmt(price * down / 100)})`}>
            <Slider value={[down]} min={3} max={50} step={1} onValueChange={(v) => setDown(v[0])} />
          </Field>
          <Field label={`Interest Rate: ${rate}%`}>
            <Slider value={[rate]} min={2} max={10} step={0.125} onValueChange={(v) => setRate(v[0])} />
          </Field>
          <Field label={`Term: ${term} years`}>
            <Slider value={[term]} min={10} max={30} step={5} onValueChange={(v) => setTerm(v[0])} />
          </Field>
        </div>
        <ResultPanel
          rows={[
            { l: "Loan amount", v: fmt(result.loan) },
            { l: "Estimated monthly P&I", v: fmt(result.monthly), highlight: true },
            { l: "Total interest paid", v: fmt(result.monthly * term * 12 - result.loan) },
          ]}
        />
      </div>
    </div>
  );
}

function RefiCalc() {
  const [costs, setCosts] = useState(6500);
  const [savings, setSavings] = useState(320);
  const months = costs > 0 && savings > 0 ? Math.ceil(costs / savings) : 0;
  return (
    <div className="bg-card rounded-2xl p-8 border border-border shadow-sm grid md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <Field label="Estimated closing costs">
          <Input type="number" value={costs} onChange={(e) => setCosts(+e.target.value)} />
        </Field>
        <Field label="Monthly payment savings">
          <Input type="number" value={savings} onChange={(e) => setSavings(+e.target.value)} />
        </Field>
      </div>
      <ResultPanel
        rows={[
          { l: "Break-even", v: months ? `${months} months` : "—", highlight: true },
          { l: "5-year net savings", v: fmt(Math.max(0, savings * 60 - costs)) },
        ]}
      />
    </div>
  );
}

function AffordCalc() {
  const [income, setIncome] = useState(120000);
  const [debts, setDebts] = useState(500);
  const [rate, setRate] = useState(6.5);
  const dti = 0.36;
  const monthlyBudget = (income / 12) * dti - debts;
  const maxLoan = monthlyBudget > 0 ? monthlyBudget / (pmt(1, rate, 360)) : 0;
  return (
    <div className="bg-card rounded-2xl p-8 border border-border shadow-sm grid md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <Field label="Annual gross income"><Input type="number" value={income} onChange={(e) => setIncome(+e.target.value)} /></Field>
        <Field label="Monthly debt payments"><Input type="number" value={debts} onChange={(e) => setDebts(+e.target.value)} /></Field>
        <Field label={`Interest rate: ${rate}%`}><Slider value={[rate]} min={2} max={10} step={0.125} onValueChange={(v) => setRate(v[0])} /></Field>
      </div>
      <ResultPanel rows={[
        { l: "Estimated max home price", v: fmt(maxLoan / 0.8), highlight: true },
        { l: "Max monthly payment", v: fmt(monthlyBudget) },
      ]} />
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <Label className="text-sm font-medium text-primary mb-2 block">{label}</Label>
      {children}
    </div>
  );
}

function ResultPanel({ rows }: { rows: { l: string; v: string; highlight?: boolean }[] }) {
  return (
    <div className="bg-primary text-white rounded-2xl p-8">
      <div className="label-eyebrow text-[color:var(--gold)] mb-4">Result</div>
      <div className="space-y-5">
        {rows.map((r) => (
          <div key={r.l}>
            <div className="text-xs uppercase tracking-wider text-white/60">{r.l}</div>
            <div className={r.highlight ? "font-display text-4xl text-[color:var(--gold)] mt-1" : "font-display text-2xl text-white mt-1"}>{r.v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
