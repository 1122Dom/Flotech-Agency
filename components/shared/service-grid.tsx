import { serviceCards } from "@/lib/site-data";

export function ServiceGrid({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {serviceCards.map((service) => (
        <article
          key={service.title}
          className="group glass-panel rounded-[30px] p-7 transition duration-300 hover:-translate-y-1 hover:border-white/25"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/6 text-[var(--accent)]">
            <service.icon />
          </div>
          <h2 className="mt-6 text-2xl font-semibold text-white">{service.title}</h2>
          <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{service.description}</p>
          {detailed ? (
            <ul className="mt-6 space-y-3 text-sm text-white/80">
              {service.details.map((detail) => (
                <li key={detail} className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-[var(--accent)]" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </article>
      ))}
    </div>
  );
}
