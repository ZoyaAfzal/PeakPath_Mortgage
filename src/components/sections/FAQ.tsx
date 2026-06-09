import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FadeInView } from "@/components/animations/FadeInView";
import { Mail, MessagesSquare } from "lucide-react";

const faqs = [
  { q: "Can't afford to put 20% down?", a: "You don't have to. Conventional loans go as low as 3% down, FHA at 3.5%, and VA/USDA can be zero-down. We'll match the loan to your savings, not the other way around." },
  { q: "Do we offer Custom Loan programs?", a: "Yes! including bank-statement loans for self-employed borrowers, asset-depletion loans, and physician programs. Custom programs require a conversation; let's talk." },
  { q: "Can I use IRA or 401(k) for a down payment?", a: "Often, yes. First-time buyers can withdraw up to $10,000 from an IRA penalty-free, and 401(k) loans are sometimes a smart bridge. We'll help you evaluate the trade-offs." },
  { q: "What's the difference between fixed and adjustable rate?", a: "Fixed rates stay the same for the entire loan term. Adjustable (ARM) rates start lower but adjust on a schedule, often a great fit if you'll move or refinance in 5–7 years." },
  { q: "What's better, fixed or adjustable?", a: "It depends on your timeline. Plan to stay 10+ years? Fixed. Likely to relocate or refi within 7? ARM could save thousands. We'll model both for your situation." },
  { q: "What is private mortgage insurance (PMI)?", a: "PMI protects the lender if you put less than 20% down on a conventional loan. It's removable once you reach 20% equity, often within a few years." },
];

export function FAQ() {
  return (
    <section className="py-24 bg-background">
      <div className="container-x">
        <FadeInView>
          <div className="max-w-2xl mb-14">
            <span className="label-eyebrow text-accent">Help center</span>
            <h2 className="font-display text-4xl md:text-5xl text-primary mt-3 leading-tight">
              Answers to commonly asked questions.
            </h2>
          </div>
        </FadeInView>

        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-14">
          <FadeInView direction="right">
            <p className="text-muted-foreground text-lg mb-8">
              Mortgage shouldn't feel mysterious. If your question isn't here, just contact us — we love these conversations.
            </p>

            <div className="space-y-3">
              <ContactRow icon={Mail} label="Email" value="help@peakpathmortgage.com" href="mailto:help@peakpathmortgage.com" />
              <ContactRow icon={MessagesSquare} label="Live chat" value="Mon–Fri · 8am–6pm MT" href="/contact" />
            </div>

            <Button variant="brand" size="lg" className="mt-8" asChild>
              <Link to="/faq">See all FAQs</Link>
            </Button>
          </FadeInView>

        <FadeInView direction="left" delay={0.1}>
          <Accordion type="single" collapsible className="w-full space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`q${i}`}
                className="bg-[color:var(--surface)] rounded-2xl border border-border px-5"
              >
                <AccordionTrigger className="text-left font-display text-lg text-primary hover:no-underline py-5">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeInView>
      </div>
    </div>
  </section>
  );
}

function ContactRow({ icon: Icon, label, value, href }: { icon: any; label: string; value: string; href: string }) {
  return (
    <a href={href} className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary transition-colors group">
      <div className="grid place-items-center h-10 w-10 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="font-medium">{value}</div>
      </div>
    </a>
  );
}
