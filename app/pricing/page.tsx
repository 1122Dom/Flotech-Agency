import { Container } from "@/components/shared/container";
import { PageIntro } from "@/components/shared/page-intro";
import { PricingCards } from "@/components/shared/pricing-cards";

export default function PricingPage() {
  return (
    <div className="pb-24 pt-28">
      <PageIntro
        eyebrow="Pricing"
        title="Simple agency packages with setup plus ongoing support."
        description="Choose a launch scope that matches your current growth stage, then expand into automation, support, and operations without switching partners."
      />
      <Container>
        <PricingCards />
      </Container>
    </div>
  );
}
