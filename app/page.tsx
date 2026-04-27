import { EscrowSection } from "@/components/sections/escrow-section";
import { FinalCta } from "@/components/sections/final-cta";
import { HeroSection } from "@/components/sections/hero-section";
import { LeadCaptureSection } from "@/components/sections/lead-capture-section";
import { PortfolioShowcase } from "@/components/sections/portfolio-showcase";
import { PricingPreview } from "@/components/sections/pricing-preview";
import { ServicesPreview } from "@/components/sections/services-preview";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { TrustSection } from "@/components/sections/trust-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustSection />
      <ServicesPreview />
      <EscrowSection />
      <PortfolioShowcase compact />
      <PricingPreview compact />
      <TestimonialsSection />
      <LeadCaptureSection />
      <FinalCta />
    </>
  );
}
