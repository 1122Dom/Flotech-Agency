import Link from "next/link";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { ServiceGrid } from "@/components/shared/service-grid";

export function ServicesPreview() {
  return (
    <section className="section-anchor py-20" id="services">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="A premium service stack built to attract, qualify, and support more customers."
          description="Each offer is structured to reduce friction in the buying journey and create a cleaner operational system behind the scenes."
        />
        <div className="mt-10">
          <ServiceGrid />
        </div>
        <div className="mt-8">
          <Link href="/services" className="inline-flex rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/5">
            Explore All Services
          </Link>
        </div>
      </Container>
    </section>
  );
}
