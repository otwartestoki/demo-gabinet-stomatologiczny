import PageShell from '@/components/pages/PageShell';
import { pages } from '@/config/pages';
import { site } from '@/config/site';
import { radiusClass } from '@/lib/style';
import { getButtonClass, getInputClass } from '@/lib/uiStyles';
import { notFound } from 'next/navigation';

export default function ContactPage() {
  if (!pages.contact.enabled) notFound();

  return (
    <PageShell>
      <section className="section bg-[var(--soft)]">
        <div className="container grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-black uppercase tracking-[.2em]" style={{ color: site.colors.primary }}>
              Konfigurowalna podstrona
            </p>
            <h1 className="mt-4 text-5xl md:text-7xl font-black tracking-[-.06em]">{pages.contact.title}</h1>
            <p className="mt-5 text-lg leading-8 opacity-75">{pages.contact.subtitle}</p>
            <div className={`${radiusClass()} card mt-8 p-7 leading-8`}>
              <p><b>Adres:</b> {site.contact.address}</p>
              <p><b>Telefon:</b> {site.contact.phone}</p>
              <p><b>Email:</b> {site.contact.email}</p>
            </div>
          </div>

          <form className={`${radiusClass()} card grid gap-4 p-7 text-slate-900`}>
            <input className={getInputClass()} placeholder="Imię" />
            <input className={getInputClass()} placeholder="Email" />
            <textarea className={getInputClass({ className: "min-h-32" })} placeholder="Wiadomość" />
            <button className={getButtonClass({ tone: "primary" })} type="button">Wyślij zapytanie</button>
          </form>
        </div>
      </section>
    </PageShell>
  );
}
