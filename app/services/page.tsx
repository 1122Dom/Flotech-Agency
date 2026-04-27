import { Container } from "@/components/shared/container";
import { PageIntro } from "@/components/shared/page-intro";
import { ServiceGrid } from "@/components/shared/service-grid";

export default function ServicesPage() {
  return (
    <div className="pb-24 pt-28">
      <PageIntro
        eyebrow="Services"
        title="Growth systems for lead generation, automation, and customer support."
        description="Our service stack is designed for agencies, consultants, clinics, home services, and multi-location operators that need premium digital execution with measurable business outcomes."
      />
      <Container>
        <ServiceGrid detailed />
      </Container>
    </div>
  );
}
