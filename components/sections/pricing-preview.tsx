import Link from "next/link";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { PricingCards } from "@/components/shared/pricing-cards";

export function PricingPreview({ compact = false }: { compact?: boolean }) {
  return (
    <section className="section-anchor py-20" id="pricing">
      <Container>
        <SectionHeading
          eyebrow="Pricing"
          title="Structured for businesses that want a clear launch path."
          description="Choose a package based on complexity and support level, then expand into deeper automation and customer operations as demand grows."
          align={compact ? "left" : "center"}
        />
        <div className="mt-10">
          <PricingCards />
        </div>
        {compact ? (
          <div className="mt-8">
            <Link href="/pricing" className="inline-flex rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/5">
              View Full Pricing
            </Link>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
