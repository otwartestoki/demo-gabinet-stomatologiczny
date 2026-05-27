import { content } from "@/data/content";
import { PageHero } from "./PageHero";

export function FAQPage() {
  return (
    <>
      <PageHero eyebrow="Osobna podstrona" title="FAQ" lead="Dedykowana strona z pytaniami i odpowiedziami. Niezależna od krótkiej sekcji FAQ na landing page." />
      <section className="section">
        <div className="container narrow faq-list">
          {content.faq.map((item) => (
            <details className="card" key={item.q}>
              <summary><strong>{item.q}</strong></summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
