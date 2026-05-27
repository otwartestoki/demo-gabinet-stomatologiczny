import Image from "next/image";
import Link from "next/link";

import { site } from "@/config/site";
import { normalizeService } from "@/lib/serviceImages";

export default function Services() {
  const services = ((site as any).services || []).map(normalizeService);

  if (!services.length) return null;

  return (
    <section id="uslugi" className="bg-white px-5 py-16 md:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
            Oferta
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--foreground)] md:text-5xl">
            Usługi
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Wybierz usługę i zobacz szczegóły na osobnej podstronie.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service: any, index: number) => (
            <Link
              key={service.slug || service.title || index}
              href={service.href || `/uslugi/${service.slug}`}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[var(--foreground)]">{service.title}</h3>
                {service.description ? (
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                    {service.description}
                  </p>
                ) : null}
                {service.price ? (
                  <p className="mt-4 text-sm font-semibold text-[var(--primary)]">{service.price}</p>
                ) : null}
                <span className="mt-5 inline-flex text-sm font-semibold text-[var(--primary)]">
                  Zobacz szczegóły →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
