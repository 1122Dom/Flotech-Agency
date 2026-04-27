import Link from "next/link";
import { Container } from "@/components/shared/container";

export function FinalCta() {
  return (
    <section className="py-20">
      <Container>
        <div className="glass-panel rounded-[36px] px-6 py-10 text-center md:px-10 md:py-14">
          <p className="text-sm uppercase tracking-[0.32em] text-[var(--accent)]">Ready to Move</p>
          <h2 className="mx-auto mt-5 max-w-3xl font-[var(--font-display)] text-4xl leading-tight text-white md:text-5xl">
            Turn your website into a customer acquisition and support system.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[var(--muted)]">
            Start with a launch package, protect delivery through escrow, and scale into automation once the system is producing qualified demand.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-[var(--accent-strong)] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#4a8fff]">
              Get Started
            </Link>
            <Link href="/portfolio" className="inline-flex items-center justify-center rounded-full border border-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/5">
              View Case Studies
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
