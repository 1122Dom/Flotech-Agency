import Link from "next/link";
import { Container } from "@/components/shared/container";
import { Waves } from "@/components/ui/wave-background";
import { stats } from "@/lib/site-data";

export function HeroSection() {
  return (
    <section className="section-anchor relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-36">
      <Waves
        className="text-white/12"
        strokeColor="currentColor"
        backgroundColor="transparent"
        pointerSize={0}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(47,124,255,0.14),transparent_42%),linear-gradient(180deg,rgba(6,17,27,0.22),rgba(6,17,27,0))]" />
      <Container className="grid items-end gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative z-10 max-w-2xl">
          <p className="animate-fade-up text-sm uppercase tracking-[0.34em] text-[var(--accent)]">
            Premium Growth Systems for Small Business
          </p>

          <h1 className="animate-fade-up animation-delay-80 mt-6 font-[var(--font-display)] text-5xl leading-[0.96] text-white md:text-7xl">
            We Build Websites That <span className="gradient-text">Bring You Customers</span>
          </h1>

          <p className="animate-fade-up animation-delay-160 mt-7 max-w-xl text-lg leading-8 text-[var(--muted)]">
            FloTech Agency designs conversion-focused websites, AI chatbot journeys,
            customer support systems, and online call center operations that help small
            businesses convert faster and respond better.
          </p>

          <div className="animate-fade-up animation-delay-240 mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-[var(--accent-strong)] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#4a8fff]">
              Get Started
            </Link>
            <Link href="/contact#book-call" className="inline-flex items-center justify-center rounded-full border border-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/5">
              Book a Free Call
            </Link>
          </div>
        </div>

        <div className="glass-panel animate-fade-scale animation-delay-140 relative z-10 rounded-[36px] p-6 md:p-7">
          <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
          <div className="grid gap-5 md:grid-cols-[1fr_0.85fr]">
            <div className="rounded-[28px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-6">
              <div className="text-sm uppercase tracking-[0.22em] text-white/55">Growth Engine</div>
              <div className="mt-6 space-y-4">
                {["Website funnel rebuilt", "AI lead qualification active", "Live support routing installed"].map((item, index) => (
                  <div
                    key={item}
                    className="animate-fade-up flex items-center justify-between rounded-2xl border border-white/6 bg-black/10 px-4 py-4"
                    style={{ animationDelay: `${350 + index * 100}ms` }}
                  >
                    <span className="text-sm text-white">{item}</span>
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--success)]">
                      Live
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-5">
              {stats.slice(0, 3).map((item, index) => (
                <div
                  key={item.label}
                  className="animate-fade-up rounded-[24px] border border-white/8 bg-white/4 p-5"
                  style={{ animationDelay: `${420 + index * 80}ms` }}
                >
                  <div className="text-3xl font-semibold text-white">{item.value}</div>
                  <div className="mt-2 text-xs uppercase tracking-[0.24em] text-[var(--accent)]">{item.label}</div>
                  <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
