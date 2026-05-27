import Image from 'next/image';
import Link from 'next/link';

import PageShell from '@/components/pages/PageShell';
import { site } from '@/config/site';
import { radiusClass } from '@/lib/style';
import { getButtonClass } from '@/lib/uiStyles';
import { getServiceImage, getServiceSlug, getServices } from '@/lib/luminso-service-routes';

export const metadata = {
  title: `Usługi | ${site.brand.name}`,
  description: site.description,
};

export default function ServicesIndexPage() {
  const services = getServices();

  return (
    <PageShell>
      <section className="section bg-[var(--soft)]">
        <div className="container">
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[.2em]" style={{ color: site.colors.primary }}>
              Oferta
            </p>
            <h1 className="mt-4 text-5xl font-black tracking-[-.06em] md:text-7xl">Usługi</h1>
            <p className="mt-5 text-lg leading-8 opacity-75">
              Poznaj zakres usług i wybierz temat, który chcesz sprawdzić dokładniej.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {services.map((service, index) => {
              const image = getServiceImage(service, index);
              const slug = getServiceSlug(service, index);

              return (
                <Link key={slug} href={`/uslugi/${slug}`} className={`${radiusClass()} card group overflow-hidden p-3`}>
                  <div className={`${radiusClass()} relative aspect-[4/3] overflow-hidden bg-[var(--secondary)]`}>
                    <Image src={image} alt={service.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-4">
                    <h2 className="text-2xl font-black">{service.title}</h2>
                    <p className="mt-3 leading-7 opacity-70">{service.short}</p>
                    <div className="mt-6 font-black" style={{ color: site.colors.primary }}>
                      Zobacz szczegóły →
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-10">
            <Link href="/kontakt" className={getButtonClass({ tone: 'primary' })}>
              Umów kontakt
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
