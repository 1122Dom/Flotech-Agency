import { Container } from "@/components/shared/container";
import { PageIntro } from "@/components/shared/page-intro";
import { SectionHeading } from "@/components/shared/section-heading";
import { stats } from "@/lib/site-data";

const principles = [
  {
    title: "Conversion before decoration",
    text: "Every page, flow, and interaction is designed to turn attention into qualified leads, booked calls, and retained customers."
  },
  {
    title: "Operational clarity",
    text: "We pair front-end polish with backend thinking so your sales, support, and customer conversations run through one system."
  },
  {
    title: "Trust as product design",
    text: "Escrow, milestone visibility, and transparent delivery reduce risk for small businesses that need confidence before they scale."
  }
];

export default function AboutPage() {
  return (
    <div className="pb-24 pt-28">
      <PageIntro
        eyebrow="About FloTech"
        title="A delivery-focused digital agency for businesses that need growth, not experiments."
        description="FloTech Agency combines conversion design, modern development, AI automation, and support operations into one commercial system built for serious service businesses."
      />

      <Container className="grid gap-6 md:grid-cols-3">
        {stats.map((item) => (
          <div key={item.label} className="glass-panel rounded-[28px] p-6">
            <div className="text-4xl font-semibold text-white">{item.value}</div>
            <p className="mt-2 text-sm uppercase tracking-[0.24em] text-[var(--accent)]">
              {item.label}
            </p>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{item.detail}</p>
          </div>
        ))}
      </Container>

      <Container className="mt-20 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <SectionHeading
            eyebrow="Why teams hire us"
            title="We design the whole customer acquisition and support journey."
            description="Instead of shipping isolated deliverables, we build revenue-ready websites, AI-assisted response systems, and service workflows that help small businesses scale with less friction."
          />
        </div>
        <div className="space-y-5">
          {principles.map((principle) => (
            <div key={principle.title} className="glass-panel rounded-[28px] p-6">
              <h3 className="text-xl font-semibold text-white">{principle.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{principle.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
