import { Container } from "@/components/shared/container";

export function PageIntro({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <Container className="pb-16">
      <div className="glass-panel rounded-[36px] px-6 py-12 md:px-10 md:py-16">
        <p className="text-sm uppercase tracking-[0.32em] text-[var(--accent)]">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl font-[var(--font-display)] text-5xl leading-tight text-white md:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--muted)]">{description}</p>
      </div>
    </Container>
  );
}
