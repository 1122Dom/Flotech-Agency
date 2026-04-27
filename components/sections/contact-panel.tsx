"use client";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/shared/container";

export function ContactPanel() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const payload = Object.fromEntries(formData as any);
    try {
      setLoading(true);
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("Network response was not ok");
      alert("Inquiry sent — we'll be in touch.");
      (e.currentTarget as HTMLFormElement).reset();
    } catch (err) {
      console.error(err);
      alert("Failed to send inquiry. Please email hello@flotechagency.com");
    } finally {
      setLoading(false);
    }
  }
  return (
    <Container className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
      <div className="glass-panel rounded-[32px] p-7">
        <p className="text-sm uppercase tracking-[0.28em] text-[var(--accent)]">
          Direct Contact
        </p>
        <h2 className="mt-5 text-3xl font-semibold text-white">Let's scope your project.</h2>
        <div className="mt-8 space-y-5 text-sm text-[var(--muted)]">
          <p>Email: hello@flotechagency.com</p>
          <p>WhatsApp: +44 0000 000 000</p>
          <p>Location: London, UK | Serving US, UK, Canada, Germany, and Europe</p>
        </div>
        <Link
          href="https://wa.me/440000000000"
          className="mt-8 inline-flex rounded-full bg-[var(--success)] px-5 py-3 text-sm font-semibold text-slate-950"
        >
          Message on WhatsApp
        </Link>
      </div>

      <form className="glass-panel rounded-[32px] p-7" onSubmit={handleSubmit}>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Name" type="text" placeholder="Your full name" />
          <Field label="Email" type="email" placeholder="you@business.com" />
        </div>
        <div className="mt-5">
          <label className="block text-sm text-white/75">
            Message
            <textarea
              rows={7}
              placeholder="Tell us about your website, chatbot, support system, or call center goals."
              className="mt-2 w-full rounded-[24px] border border-white/10 bg-white/5 px-4 py-4 text-white outline-none transition placeholder:text-white/30 focus:border-[var(--accent)]"
            />
          </label>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="mt-6 inline-flex rounded-full bg-[var(--accent-strong)] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#4a8fff] disabled:opacity-60"
        >
          {loading ? "Sending..." : "Send Inquiry"}
        </button>
      </form>
    </Container>
  );
}

function Field({
  label,
  type,
  placeholder
}: {
  label: string;
  type: string;
  placeholder: string;
}) {
  return (
    <label className="block text-sm text-white/75">
      {label}
      <input
        type={type}
        placeholder={placeholder}
        className="mt-2 h-14 w-full rounded-[20px] border border-white/10 bg-white/5 px-4 text-white outline-none transition placeholder:text-white/30 focus:border-[var(--accent)]"
      />
    </label>
  );
}
