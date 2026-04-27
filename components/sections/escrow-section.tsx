import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { escrowSteps } from "@/lib/site-data";

export function EscrowSection() {
  return (
    <section className="section-anchor py-20" id="escrow">
      <Container className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <SectionHeading
            eyebrow="Protected Delivery"
            title="Your project is protected by an escrow-first process."
            description="Small businesses need confidence before committing. FloTech uses a transparent delivery system so clients only release payment when approved milestones are complete."
          />
          <div className="mt-8 rounded-[28px] border border-[var(--border)] bg-[linear-gradient(180deg,rgba(94,199,255,0.08),rgba(94,199,255,0.02))] p-6">
            <p className="text-lg font-semibold text-white">Clients only pay when satisfied.</p>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              Funds are held securely, work is reviewed in milestones, and every delivery stage is visible before approval.
            </p>
          </div>
        </div>

        <div className="glass-panel rounded-[34px] p-6 md:p-8">
          <div className="space-y-5">
            {escrowSteps.map((step) => (
              <div key={step.number} className="grid gap-4 rounded-[26px] border border-white/8 bg-white/4 p-5 md:grid-cols-[72px_1fr]">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-strong)] text-lg font-semibold text-white">
                  {step.number}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
