import { Hero } from "@/components/home/Hero";
import { TrustStats } from "@/components/home/TrustStats";
import { ServicePillars } from "@/components/home/ServicePillars";
import { RoutesPreview } from "@/components/home/RoutesPreview";
import { WhyUs } from "@/components/home/WhyUs";
import { TripsPreview } from "@/components/home/TripsPreview";
import { FounderNote } from "@/components/home/FounderNote";
import { PortalSteps } from "@/components/PortalSteps";
import { Testimonials } from "@/components/home/Testimonials";
import { CTABanner } from "@/components/CTABanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStats />
      <ServicePillars />
      <RoutesPreview />
      <WhyUs />
      <TripsPreview />
      <FounderNote />
      <PortalSteps />
      <Testimonials />
      <CTABanner />
    </>
  );
}
