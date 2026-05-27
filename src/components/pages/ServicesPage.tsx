import Link from "next/link";
import { content } from "@/data/content";
import { PageHero } from "./PageHero";

export function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Oferta"
        title="Usługi"
        lead="Pełna lista usług. Każda karta prowadzi do osobnej podstrony szczegółowej, dzięki czemu landing page zostaje prosty, a SEO i sprzedaż mogą działać na poziomie konkretnych usług."
      />
      <section className="section">
        <div className="container grid services page-grid">
          {content.services.map((service) => (
            <article className="card service-list-card" key={service.slug}>
              <small className="service-category">{service.category}</small>
              <h3>{service.title}</h3>
              <p>{service.shortText}</p>
              <div className="service-meta">
                <span>{service.duration}</span>
                <span>{service.price}</span>
              </div>
              <Link className="btn secondary" href={`/uslugi/${service.slug}`}>Dowiedz się więcej</Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
