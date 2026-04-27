"use client";

import { useState } from "react";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { caseStudies } from "@/lib/site-data";

export function PortfolioShowcase({ compact = false }: { compact?: boolean }) {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section className="section-anchor py-20" id="portfolio">
      <Container>
        <SectionHeading
          eyebrow="Case Studies"
          title="Sample engagements that show what premium execution looks like."
          description="Each project is framed around business friction, implementation scope, and measurable commercial outcomes."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {caseStudies.slice(0, compact ? 3 : caseStudies.length).map((study, index) => (
            <button
              key={study.business}
              type="button"
              onClick={() => setSelected(index)}
              className="glass-panel group rounded-[30px] p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-white/25"
            >
              <div className="text-sm uppercase tracking-[0.24em] text-[var(--accent)]">{study.industry}</div>
              <h3 className="mt-5 text-2xl font-semibold text-white">{study.business}</h3>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{study.problem}</p>
              <div className="mt-8 rounded-[24px] border border-white/8 bg-white/4 p-4">
                <div className="text-xs uppercase tracking-[0.24em] text-white/55">Result</div>
                <p className="mt-2 text-lg font-semibold text-white">{study.result}</p>
              </div>
            </button>
          ))}
        </div>

        {selected !== null ? (
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/82 p-4"
            onClick={() => setSelected(null)}
          >
            <div
              className="glass-panel animate-fade-scale max-h-[90vh] w-full max-w-3xl overflow-auto rounded-[34px] p-7 md:p-9"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-[var(--accent)]">{caseStudies[selected].industry}</p>
                  <h3 className="mt-4 text-3xl font-semibold text-white">{caseStudies[selected].business}</h3>
                </div>
                <button type="button" onClick={() => setSelected(null)} className="rounded-full border border-white/10 px-3 py-2 text-sm text-white">
                  Close
                </button>
              </div>
              <div className="mt-8 grid gap-5 md:grid-cols-3">
                <DetailBlock label="Problem" value={caseStudies[selected].problem} />
                <DetailBlock label="Solution" value={caseStudies[selected].solution} />
                <DetailBlock label="Result" value={caseStudies[selected].result} />
              </div>
            </div>
          </div>
        ) : null}
      </Container>
    </section>
  );
}

function DetailBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[24px] border border-white/8 bg-white/4 p-5">
      <div className="text-xs uppercase tracking-[0.22em] text-white/55">{label}</div>
      <p className="mt-3 text-sm leading-7 text-white/85">{value}</p>
    </div>
  );
}
