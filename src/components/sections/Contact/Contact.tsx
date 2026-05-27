import { site } from '@/config/site';
import { radiusClass } from '@/lib/style';

export default function Contact() {
  const socialLinks = (site.socialLinks || []) as readonly {
    name?: string;
    label?: string;
    href: string;
    icon?: string;
    image?: string;
  }[];

  return (
    <section className="section contact-section bg-[var(--soft)]" id="contact">
      <div className="container">
        <div className={`${radiusClass()} contact-card card`}>
          <div>
            <p
              className="text-sm font-black uppercase tracking-[.2em]"
              style={{ color: site.colors.primary }}
            >
              Kontakt
            </p>

            <h2 className="mt-4 text-4xl font-black tracking-[-.05em] md:text-5xl">
              Umów wizytę lub zapytaj o szczegóły
            </h2>

            <p className="mt-5 text-lg leading-8 opacity-75">
              Skontaktuj się z nami telefonicznie, mailowo albo przez media społecznościowe.
              Odpowiemy na pytania i pomożemy dobrać odpowiedni termin.
            </p>

            {socialLinks.length > 0 ? (
              <div className="contact-social-grid" aria-label="Social media">
                {socialLinks.map((item) => {
                  const label = item.label || item.name || 'Social media';
                  const image = item.image || item.icon;

                  return (
                    <a
                      key={`${label}-${item.href}`}
                      className="contact-social-button"
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                    >
                      {image ? <img src={image} alt="" /> : null}
                      <span>{label}</span>
                    </a>
                  );
                })}
              </div>
            ) : null}
          </div>

          <div className="contact-details">
            <a className="contact-detail" href={`tel:${site.business.phone}`}>
              <span>Telefon</span>
              <strong>{site.business.phone}</strong>
            </a>

            <a className="contact-detail" href={`mailto:${site.business.email}`}>
              <span>E-mail</span>
              <strong>{site.business.email}</strong>
            </a>

            <div className="contact-detail">
              <span>Adres</span>
              <strong>{site.business.address}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
