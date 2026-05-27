import { site } from '@/config/site';
import Reveal from '../ui/Reveal';
import { radiusClass, sectionBg } from '@/lib/style';
import { getButtonClass, getInputClass } from '@/lib/uiStyles';

export default function Contact() {
  return (
    <section id="contact" className={`section ${sectionBg('contact')}`}>
      <div className="container grid md:grid-cols-2 gap-10">
        <Reveal>
          <p
            className="text-sm font-black uppercase tracking-[.2em]"
            style={{ color: site.colors.primary }}
          >
            Kontakt
          </p>

          <h2 className="mt-3 text-4xl md:text-5xl font-black tracking-[-.04em]">
            Porozmawiajmy o stronie
          </h2>

          <p className="text-lg leading-8 mt-4 opacity-80">
            {site.contact.address}
            <br />
            {site.contact.phone}
            <br />
            {site.contact.email}
          </p>

          <div className="mt-6 flex gap-3 flex-wrap">
            {site.social.map((s) => (
              <a
                key={s.name}
                href={s.href}
                aria-label={s.name}
                className={`${radiusClass()} h-14 w-14 bg-white border grid place-items-center hover:-translate-y-1 transition`}
              >
                <img
                  src={s.icon}
                  alt={s.name}
                  className="h-7 w-7 object-contain"
                />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal from="right">
          <form className={`${radiusClass()} card p-7 grid gap-4 text-slate-900`}>
            <input className={getInputClass()} placeholder="Imię" />
            <input className={getInputClass()} placeholder="Email" />
            <textarea
              className={getInputClass({ className: 'min-h-32' })}
              placeholder="Wiadomość"
            />
            <button className={getButtonClass({ tone: 'primary' })} type="button">
              Wyślij zapytanie
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
