import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { testimonials } from "@/lib/site-data";

export function TestimonialsSection() {
  return (
    <section className="section-anchor py-20">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="What clients say after launch."
          description="The strongest agency signal is not design taste alone. It is confidence, faster response times, and measurable movement in qualified demand."
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="glass-panel rounded-[30px] p-6">
              <p className="text-base leading-8 text-white/88">"{testimonial.quote}"</p>
              <div className="mt-8 border-t border-white/8 pt-5">
                <div className="text-lg font-semibold text-white">{testimonial.name}</div>
                <div className="mt-1 text-sm text-[var(--muted)]">{testimonial.business}</div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
