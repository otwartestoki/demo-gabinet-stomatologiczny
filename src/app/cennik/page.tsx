import PageShell from '@/components/pages/PageShell';
import { pages } from '@/config/pages';
import { site } from '@/config/site';
import { radiusClass } from '@/lib/style';
import { getButtonClass } from '@/lib/uiStyles';
import { notFound } from 'next/navigation';

type PricingPackage = {
  name: string;
  price: string;
  description?: string;
  features?: readonly string[];
};

export default function PricingPage() {
  if (!pages.pricing.enabled) notFound();

  const packages = pages.pricing.packages as readonly PricingPackage[];

  return (
    <PageShell>
      <section className="section bg-[var(--soft)]">
        <div className="container">
          <p
            className="text-sm font-black uppercase tracking-[.2em]"
            style={{ color: site.colors.primary }}
          >
            Konfigurowalna podstrona
          </p>

          <h1 className="mt-4 text-5xl font-black tracking-[-.06em] md:text-7xl">
            {pages.pricing.title}
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 opacity-75">
            {pages.pricing.subtitle}
          </p>

          <p className="mt-3 max-w-3xl leading-7 opacity-70">
            {pages.pricing.intro}
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {packages.map((p) => (
              <article key={p.name} className={`${radiusClass()} card p-7`}>
                <h2 className="text-2xl font-black">{p.name}</h2>

                <p
                  className="mt-3 text-3xl font-black"
                  style={{ color: site.colors.primary }}
                >
                  {p.price}
                </p>

                {p.description ? (
                  <p className="mt-4 leading-7 opacity-70">{p.description}</p>
                ) : null}

                {p.features?.length ? (
                  <ul className="mt-5 grid gap-2">
                    {p.features.map((f) => (
                      <li key={f} className="font-bold">
                        ✓ {f}
                      </li>
                    ))}
                  </ul>
                ) : null}

                <a
                  className={getButtonClass({ tone: 'primary', className: 'mt-7' })}
                  href="/#contact"
                >
                  Zapytaj o pakiet
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
