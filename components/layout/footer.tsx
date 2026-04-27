import Link from "next/link";
import { Container } from "@/components/shared/container";
import { navLinks } from "@/lib/site-data";

const socials = [
  { label: "LinkedIn", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "X", href: "#" }
];

export function Footer() {
  return (
    <footer className="border-t border-white/6 py-12">
      <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="text-sm uppercase tracking-[0.28em] text-[var(--accent)]">FloTech Agency</div>
          <h2 className="mt-4 max-w-xl text-3xl font-semibold text-white">
            Premium web systems, automation, and support infrastructure for ambitious small businesses.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--muted)]">
            Built for operators in the US, UK, Canada, Germany, and the wider European market who need a serious agency partner.
          </p>
        </div>

        <div className="grid gap-10 sm:grid-cols-2">
          <div>
            <h3 className="text-sm uppercase tracking-[0.22em] text-white/60">Pages</h3>
            <div className="mt-4 space-y-3">
              {navLinks.map((item) => (
                <Link key={item.href} href={item.href} className="block text-sm text-[var(--muted)] transition hover:text-white">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm uppercase tracking-[0.22em] text-white/60">Social</h3>
            <div className="mt-4 space-y-3">
              {socials.map((item) => (
                <Link key={item.label} href={item.href} className="block text-sm text-[var(--muted)] transition hover:text-white">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
