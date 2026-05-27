import Link from "next/link";
import { content } from "@/data/content";

export function Services({ mode = "full" }: { mode?: "full" | "preview" }) {
  const services = mode === "preview" ? content.services.slice(0, 3) : content.services;
  const section = content.servicesSection;

  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow">{section.eyebrow}</div>
            <h2>{mode === "preview" ? section.previewTitle : section.fullTitle}</h2>
            <p className="lead">{section.lead}</p>
          </div>
          {mode === "preview" && <Link className="btn secondary" href="/uslugi">{section.previewCta}</Link>}
        </div>
        <div className="grid services">
          {services.map((service) => (
            <article className="card service-card" key={service.slug}>
              <div className={`service-image service-image-${service.image}`} aria-hidden="true">
                <span>{service.title.split(" ").map((word) => word[0]).join("").slice(0, 2)}</span>
              </div>
              <div className="service-body">
                <small className="service-category">{service.category}</small>
                <h3>{service.title}</h3>
                <p>{service.shortText}</p>
                <Link className="text-link" href={`/uslugi/${service.slug}`}>{section.cardCta} →</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
