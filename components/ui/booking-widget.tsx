import { availability } from "@/lib/site-data";

export function BookingWidget() {
  return (
    <div className="glass-panel rounded-[32px] p-6 md:p-7">
      <p className="text-sm uppercase tracking-[0.28em] text-[var(--accent)]">Book a Call</p>
      <h3 className="mt-3 text-2xl font-semibold text-white">Choose a discovery slot</h3>
      <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
        Calendly-style preview UI for a 30-minute growth and systems consultation.
      </p>
      <div className="mt-8 grid gap-3">
        {availability.map((slot) => (
          <button
            key={slot.day}
            type="button"
            className="rounded-[24px] border border-white/8 bg-white/4 px-5 py-4 text-left transition hover:border-white/20 hover:bg-white/6"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-sm uppercase tracking-[0.22em] text-[var(--accent)]">{slot.day}</div>
                <div className="mt-2 text-lg font-semibold text-white">{slot.time}</div>
              </div>
              <div className="rounded-full border border-white/10 px-3 py-2 text-xs uppercase tracking-[0.18em] text-white/60">
                30 min
              </div>
            </div>
          </button>
        ))}
      </div>
      <div className="mt-6 rounded-[24px] border border-[var(--border)] bg-[var(--accent)]/8 p-4 text-sm leading-7 text-[var(--muted)]">
        Includes website review, automation opportunities, recommended package, and an estimated rollout timeline.
      </div>
    </div>
  );
}
