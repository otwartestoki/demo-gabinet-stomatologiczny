import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import PageShell from '@/components/pages/PageShell';
import { site } from '@/config/site';
import { radiusClass } from '@/lib/style';
import { getButtonClass } from '@/lib/uiStyles';
import { findServiceBySlug, getServiceImage, getServiceSlug, getServices } from '@/lib/luminso-service-routes';

type ServicePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getServices().map((service, index) => ({
    slug: getServiceSlug(service, index),
  }));
}

export async function generateMetadata({ params }: ServicePageProps) {
  const { slug } = await params;
  const found = findServiceBySlug(slug);

  return {
    title: found ? `${found.service.title} | ${site.brand.name}` : `Usługa | ${site.brand.name}`,
    description: found?.service.short || site.description,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const found = findServiceBySlug(slug);

  if (!found) notFound();

  const { service, index } = found;
  const image = getServiceImage(service, index);

  return (
    <PageShell>
      <section className="section bg-[var(--soft)]">
        <div className="container grid items-center gap-10 md:grid-cols-[1fr_.78fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[.2em]" style={{ color: site.colors.primary }}>
              Usługa
            </p>
            <h1 className="mt-4 max-w-3xl text-5xl font-black tracking-[-.06em] md:text-7xl">
              {service.title}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 opacity-75">
              {service.short}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/kontakt" className={getButtonClass({ tone: 'primary' })}>
                Umów kontakt
              </Link>
              <Link href="/uslugi" className={getButtonClass({ tone: 'secondary' })}>
                Wróć do usług
              </Link>
            </div>
          </div>

          <div className={`${radiusClass()} card overflow-hidden p-3`}>
            <div className={`${radiusClass()} relative aspect-[4/5] w-full overflow-hidden bg-[var(--secondary)]`}>
              <Image
                src={image}
                alt={service.title}
                fill
                priority
                sizes="(min-width: 768px) 38vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container grid gap-6 md:grid-cols-[.72fr_1fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[.2em]" style={{ color: site.colors.primary }}>
              Szczegóły
            </p>
            <h2 className="mt-4 text-4xl font-black tracking-[-.05em] md:text-5xl">
              Zakres usługi
            </h2>
          </div>

          <div className={`${radiusClass()} card p-7 md:p-9`}>
            <p className="text-lg leading-8 opacity-75">{service.details}</p>
            <div className="mt-7 border-t border-slate-200 pt-6">
              <p className="text-sm font-black uppercase tracking-[.18em] opacity-50">Cena orientacyjna</p>
              <p className="mt-2 text-3xl font-black" style={{ color: site.colors.primary }}>
                {service.price}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-[var(--soft)]">
        <div className="container">
          <div className={`${radiusClass()} card flex flex-col gap-5 p-7 md:flex-row md:items-center md:justify-between md:p-9`}>
            <div>
              <h2 className="text-3xl font-black tracking-[-.04em]">Chcesz zapytać o tę usługę?</h2>
              <p className="mt-2 leading-7 opacity-70">Przejdź do kontaktu i ustal szczegóły wizyty.</p>
            </div>
            <Link href="/kontakt" className={getButtonClass({ tone: 'primary' })}>
              Kontakt
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
