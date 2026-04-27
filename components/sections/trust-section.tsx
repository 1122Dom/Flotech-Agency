import { Container } from "@/components/shared/container";
import { trustBadges } from "@/lib/site-data";

export function TrustSection() {
  return (
    <section className="section-anchor py-10">
      <Container>
        <div className="glass-panel rounded-[32px] px-6 py-8 md:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.32em] text-[var(--accent)]">Trusted by businesses worldwide</p>
              <h2 className="mt-3 text-2xl font-semibold text-white md:text-3xl">
                Built for operators who want commercial clarity, secure delivery, and better response systems.
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:w-[420px]">
              {trustBadges.map((badge) => (
                <div key={badge} className="rounded-2xl border border-white/8 bg-white/4 px-4 py-3 text-sm text-white/85">
                  {badge}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {["North Peak Dental", "Harbor Legal", "Luma Clinic", "Prime Roofing", "Axis Finance"].map((logo) => (
              <div key={logo} className="flex min-h-16 items-center justify-center rounded-2xl border border-white/8 bg-black/10 px-4 text-sm uppercase tracking-[0.2em] text-white/55">
                {logo}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
