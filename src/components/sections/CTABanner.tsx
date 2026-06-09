import { Link } from "@tanstack/react-router";
import { Mountain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeInView } from "@/components/animations/FadeInView";

export function CTABanner() {
  return (
    <section className="py-24 bg-primary text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_30%,white,transparent_50%)]" />
      <div className="container-x relative z-10 text-center max-w-3xl mx-auto">
        <FadeInView>
          <div className="inline-grid place-items-center h-16 w-16 rounded-full bg-[color:var(--gold)] text-primary mb-6">
            <Mountain className="h-8 w-8" />
          </div>
          <h2 className="font-display text-4xl md:text-6xl leading-tight">
            Find the right home for your budget.
          </h2>
          <p className="mt-5 text-white/80 text-lg">
            Free pre-qualification in 15 minutes. No credit pull. No commitment.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <Button variant="heroOutline" size="xl" asChild>
              <Link to="/contact">Get Pre-Qualified</Link>
            </Button>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
