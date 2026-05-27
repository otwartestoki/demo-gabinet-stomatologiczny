import { site } from "@/config/site";
import { PageHero } from "./PageHero";

export function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Osobna podstrona" title="Kontakt" lead="Pełna strona kontaktowa z mapą, danymi, social mediami i formularzem." />
      <section className="section">
        <div className="container">
          <div className="map">Miejsce na mapę Google / iframe</div>
          <div className="contact-grid">
            <div className="card"><h3>Dane kontaktowe</h3><p>{site.address}</p><p>{site.phone}</p><p>{site.email}</p></div>
            <div className="card"><h3>Social media</h3><p>Facebook: {site.facebookUrl}</p><p>Instagram: {site.instagramUrl}</p></div>
            <form className="card form"><h3>Formularz</h3><input placeholder="Imię"/><input placeholder="Email"/><textarea placeholder="Wiadomość" rows={4}/><button className="btn" type="button">Wyślij</button></form>
          </div>
        </div>
      </section>
    </>
  );
}
