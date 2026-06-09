import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FadeInView } from "@/components/animations/FadeInView";
import { Mail } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — PeakPath Mortgage" },
      { name: "description", content: "Get in touch with PeakPath Mortgage — Durango, Colorado. Free 15-minute pre-qualification." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Let's talk through your numbers."
        subtitle="15-minute call, no credit pull, no pressure. We'll tell you exactly what's possible."
        image="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1600&q=80"
        crumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]}
      />

      <section className="py-20 bg-background">
        <div className="container-x grid lg:grid-cols-[1.4fr_1fr] gap-12">
          <FadeInView>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
                toast.success("Thanks — we'll be in touch within one business day.");
              }}
              className="bg-[color:var(--surface)] rounded-2xl p-8 border border-border space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="first">First name</Label>
                  <Input id="first" required className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="last">Last name</Label>
                  <Input id="last" required className="mt-1.5" />
                </div>
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" required className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" type="tel" className="mt-1.5" />
              </div>
              <div>
                <Label htmlFor="msg">How can we help?</Label>
                <Textarea id="msg" rows={5} className="mt-1.5" placeholder="I'm thinking about refinancing my home in..." />
              </div>
              <Button type="submit" variant="accent" size="lg" className="w-full">
                {sent ? "Sent!" : "Send message"}
              </Button>
            </form>
          </FadeInView>

          <FadeInView direction="left">
            <div className="space-y-4">
              <InfoCard icon={Mail} title="Email" value="help@peakpathmortgage.com" href="mailto:help@peakpathmortgage.com" />
            </div>
          </FadeInView>
        </div>
      </section>
    </>
  );
}

function InfoCard({ icon: Icon, title, value, href }: { icon: any; title: string; value: string; href?: string }) {
  const inner = (
    <div className="flex items-start gap-4 p-5 rounded-2xl bg-card border border-border hover:border-primary transition-colors">
      <div className="grid place-items-center h-11 w-11 rounded-full bg-primary text-primary-foreground shrink-0"><Icon className="h-5 w-5" /></div>
      <div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground">{title}</div>
        <div className="font-semibold text-primary mt-0.5">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href}>{inner}</a> : inner;
}
