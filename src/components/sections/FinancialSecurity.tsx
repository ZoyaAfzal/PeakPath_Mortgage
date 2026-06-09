import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { FadeInView } from "@/components/animations/FadeInView";
import { CheckCircle2 } from "lucide-react";

export function FinancialSecurity() {
  return (
    <section className="py-24 bg-[color:var(--surface)]">
      <div className="container-x">
        <FadeInView>
          <div className="max-w-2xl mb-14">
            <span className="label-eyebrow text-accent">Why PeakPath</span>
            <h2 className="font-display text-4xl md:text-5xl text-primary mt-3 leading-tight">
              Financial security starts at home.
            </h2>
          </div>
        </FadeInView>

        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <FadeInView direction="right">
            <div className="relative">
              <div className="absolute -inset-4 border-2 border-[color:var(--gold)] rounded-2xl translate-x-6 translate-y-6" />
              <img
                src="https://images.pexels.com/photos/8293653/pexels-photo-8293653.jpeg?w=900&q=80"
                alt="Family at home"
                className="relative z-10 rounded-2xl shadow-2xl w-full h-[520px] object-cover"
              />
            </div>
          </FadeInView>

          <FadeInView direction="left" delay={0.15}>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Unlike national lenders, every loan we originate is processed in-house by a local team
              who knows Colorado's market from Durango to Telluride. That means faster decisions,
              cleaner closings, and a real person on the other end of the phone.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "In-house underwriting & processing",
                "Same-day pre-qualification",
                "Local appraisers who know your market",
                "Transparent, all-in pricing",
              ].map((l) => (
                <li key={l} className="flex items-center gap-3 text-foreground">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                  {l}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="brand" size="lg" asChild><Link to="/about">Meet the Team</Link></Button>
              <Button variant="brandOutline" size="lg" asChild><Link to="/contact">Get Started</Link></Button>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
