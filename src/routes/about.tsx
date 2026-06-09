import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/layout/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { Button } from "@/components/ui/button";
import { FadeInView } from "@/components/animations/FadeInView";
import { Award, Users, MapPin } from "lucide-react";
import { CountUp } from "@/components/animations/CountUp";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — PeakPath Mortgage" },
      { name: "description", content: "Meet the local Durango team helping Colorado families finance the homes they love." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About PeakPath"
        title="Local. Independent. Built for Colorado."
        subtitle="Since 2008, we've helped over 500 families finance the homes they love — without ever outsourcing a single loan."
        image="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1600&q=80"
        crumbs={[{ label: "Home", to: "/" }, { label: "About" }]}
      />

      <section className="py-20 bg-background">
        <div className="container-x grid lg:grid-cols-2 gap-14 items-center">
          <FadeInView>
            <span className="label-eyebrow text-accent">Our story</span>
            <h2 className="font-display text-4xl text-primary mt-3 mb-5 leading-tight">A small team that does big work.</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              PeakPath was founded on a simple premise: a mortgage is one of the most important financial decisions of your life — and it deserves a real human being on the other end of the phone. We're brokers, not bankers, which means we shop dozens of investors to find the right loan, not the only one a single bank offers.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mt-4">
              We're headquartered in downtown Durango, licensed across Colorado, and proud to be a community-built business.
            </p>
            <div className="mt-8 flex gap-3">
              <Button variant="brand" asChild><Link to="/contact">Get in touch</Link></Button>
              <Button variant="brandOutline" asChild><Link to="/blog">Read the journal</Link></Button>
            </div>
          </FadeInView>

          <FadeInView direction="left">
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=900&q=80"
              alt="PeakPath team"
              className="rounded-2xl shadow-xl w-full h-[480px] object-cover"
            />
          </FadeInView>
        </div>
      </section>

      <section className="py-20 bg-[color:var(--surface)]">
        <div className="container-x grid md:grid-cols-3 gap-6">
          {[
            { icon: Users, n: 500, suffix: "+", l: "Families served" },
            { icon: Award, n: 17, suffix: " yrs", l: "Local experience" },
            { icon: MapPin, n: 64, suffix: " CO counties", l: "Licensed to serve" },
          ].map((s) => (
            <FadeInView key={s.l}>
              <div className="bg-card rounded-2xl p-8 border border-border shadow-sm text-center">
                <div className="grid place-items-center h-14 w-14 mx-auto rounded-2xl bg-primary/10 text-primary mb-4">
                  <s.icon className="h-6 w-6" />
                </div>
                <div className="font-display text-4xl text-primary"><CountUp to={s.n} suffix={s.suffix} /></div>
                <div className="text-muted-foreground mt-1">{s.l}</div>
              </div>
            </FadeInView>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
