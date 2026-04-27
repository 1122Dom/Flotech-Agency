import Link from "next/link";
import { pricingTiers } from "@/lib/site-data";

export function PricingCards() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {pricingTiers.map((tier) => (
        <div
          key={tier.name}
          className={`glass-panel relative rounded-[32px] p-7 ${
            tier.popular ? "border-[var(--accent)]" : ""
          }`}
        >
          {tier.popular ? (
            <span className="absolute right-6 top-6 rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-950">
              Most Popular
            </span>
          ) : null}
          <h2 className="text-3xl font-semibold text-white">{tier.name}</h2>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{tier.summary}</p>
          <div className="mt-8 grid gap-4 rounded-[24px] border border-white/8 bg-white/4 p-5">
            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-white/55">Setup</div>
              <div className="mt-2 text-3xl font-semibold text-white">{tier.setup}</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-white/55">Monthly</div>
              <div className="mt-2 text-3xl font-semibold text-white">{tier.monthly}</div>
            </div>
          </div>
          <ul className="mt-8 space-y-3 text-sm text-white/80">
            {tier.features.map((feature) => (
              <li key={feature} className="flex gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-[var(--accent)]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className={`mt-8 inline-flex rounded-full px-5 py-3 text-sm font-semibold transition ${
              tier.popular
                ? "bg-[var(--accent-strong)] text-white hover:bg-[#4a8fff]"
                : "border border-white/10 text-white hover:bg-white/5"
            }`}
          >
            Choose {tier.name}
          </Link>
        </div>
      ))}
    </div>
  );
}
