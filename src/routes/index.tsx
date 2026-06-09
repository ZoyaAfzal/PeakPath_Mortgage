import { createFileRoute } from "@tanstack/react-router";
import {
  Hero, ServiceCards, FinancialSecurity, Specialties,
  MortgageResources, FAQ, Testimonials, NewsSection, CTABanner,
  RealtorPortal,
} from "@/components/sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PeakPath Mortgage — Colorado Home Loans, Local Experts" },
      { name: "description", content: "Durango's local mortgage broker. Purchase, refinance, and cash-out loans with in-house processing and same-day pre-qualification." },
      { property: "og:title", content: "PeakPath Mortgage — Colorado Home Loans" },
      { property: "og:description", content: "Every summit starts with a single step home." },
      { property: "og:url", content: "/" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <ServiceCards />
      <FinancialSecurity />
      <Specialties />
      <RealtorPortal />
      <MortgageResources />
      <FAQ />
      <Testimonials />
      <NewsSection />
      <CTABanner />
    </>
  );
}
