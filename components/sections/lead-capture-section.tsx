import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { BookingWidget } from "@/components/ui/booking-widget";
import { MultiStepLeadForm } from "@/components/ui/multi-step-lead-form";

export function LeadCaptureSection() {
  return (
    <section className="section-anchor py-20" id="lead-form">
      <Container>
        <SectionHeading
          eyebrow="Lead Capture"
          title="A smoother inquiry experience converts more serious prospects."
          description="Instead of a generic contact form, this onboarding flow helps prospects self-qualify and gives your team cleaner lead context from the first conversation."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_0.92fr]">
          <MultiStepLeadForm />
          <div id="book-call">
            <BookingWidget />
          </div>
        </div>
      </Container>
    </section>
  );
}
