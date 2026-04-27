"use client";

import { useState } from "react";
import { leadFormSteps } from "@/lib/site-data";

type FormState = {
  businessType: string;
  serviceNeed: string;
  contactName: string;
  contactEmail: string;
};

const initialState: FormState = {
  businessType: "",
  serviceNeed: "",
  contactName: "",
  contactEmail: ""
};

export function MultiStepLeadForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(initialState);
  const [loading, setLoading] = useState(false);
  const progress = ((step + 1) / leadFormSteps.length) * 100;

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  return (
    <div className="glass-panel rounded-[32px] p-6 md:p-7">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-[var(--accent)]">
            Multi-Step Lead Form
          </p>
          <h3 className="mt-3 text-2xl font-semibold text-white">Start your onboarding</h3>
        </div>
        <div className="text-sm text-white/55">
          Step {step + 1} of {leadFormSteps.length}
        </div>
      </div>

      <div className="mt-6 h-2 rounded-full bg-white/8">
        <div
          className="h-2 rounded-full bg-[linear-gradient(90deg,var(--accent),var(--accent-strong))]"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div key={step} className="animate-step-in mt-8">
        {step === 0 ? (
          <ChoiceStep
            title="What type of business do you run?"
            choices={leadFormSteps[0].options}
            value={form.businessType}
            onSelect={(value) => update("businessType", value)}
          />
        ) : null}

        {step === 1 ? (
          <ChoiceStep
            title="What do you need most right now?"
            choices={leadFormSteps[1].options}
            value={form.serviceNeed}
            onSelect={(value) => update("serviceNeed", value)}
          />
        ) : null}

        {step === 2 ? (
          <div>
            <h4 className="text-xl font-semibold text-white">
              Where should we send next steps?
            </h4>
            <div className="mt-6 grid gap-4">
              <Input
                label="Contact name"
                placeholder="Your name"
                value={form.contactName}
                onChange={(value) => update("contactName", value)}
              />
              <Input
                label="Email address"
                placeholder="you@business.com"
                value={form.contactEmail}
                onChange={(value) => update("contactEmail", value)}
              />
              <div className="rounded-[24px] border border-[var(--border)] bg-[var(--accent)]/8 p-4 text-sm leading-7 text-[var(--muted)]">
                You'll receive a follow-up with package guidance, suggested next
                steps, and the best route for a discovery call.
              </div>
            </div>
          </div>
        ) : null}
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={() => setStep((current) => Math.max(0, current - 1))}
          disabled={step === 0}
          className="rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-40 hover:bg-white/5"
        >
          Back
        </button>
        <button
          type="button"
          onClick={async () => {
            if (step < leadFormSteps.length - 1) {
              setStep((current) => current + 1);
              return;
            }
            try {
              setLoading(true);
              const res = await fetch('/api/inquiry', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
              });
              if (!res.ok) throw new Error('Network response was not ok');
              alert('Inquiry submitted. We will contact you shortly.');
              setForm(initialState);
              setStep(0);
            } catch (err) {
              console.error(err);
              alert('Failed to submit inquiry. Please try again later.');
            } finally {
              setLoading(false);
            }
          }}
          disabled={loading}
          className="rounded-full bg-[var(--accent-strong)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#4a8fff] disabled:opacity-60"
        >
          {loading ? 'Sending...' : step === leadFormSteps.length - 1 ? 'Submit Inquiry' : 'Continue'}
        </button>
      </div>
    </div>
  );
}

function ChoiceStep({
  title,
  choices,
  value,
  onSelect
}: {
  title: string;
  choices: string[];
  value: string;
  onSelect: (value: string) => void;
}) {
  return (
    <div>
      <h4 className="text-xl font-semibold text-white">{title}</h4>
      <div className="mt-6 grid gap-3">
        {choices.map((choice) => (
          <button
            key={choice}
            type="button"
            onClick={() => onSelect(choice)}
            className={`rounded-[24px] border px-4 py-4 text-left text-sm transition ${
              value === choice
                ? "border-[var(--accent)] bg-[var(--accent)]/10 text-white"
                : "border-white/8 bg-white/4 text-[var(--muted)] hover:border-white/18 hover:text-white"
            }`}
          >
            {choice}
          </button>
        ))}
      </div>
    </div>
  );
}

function Input({
  label,
  placeholder,
  value,
  onChange
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block text-sm text-white/75">
      {label}
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 h-14 w-full rounded-[20px] border border-white/10 bg-white/5 px-4 text-white outline-none transition placeholder:text-white/30 focus:border-[var(--accent)]"
        placeholder={placeholder}
      />
    </label>
  );
}
