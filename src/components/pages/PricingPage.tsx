import { content } from "@/data/content";
import { PageHero } from "./PageHero";

export function PricingPage() {
  return (
    <>
      <PageHero eyebrow="Osobna podstrona" title="Cennik" lead="Pełny cennik jako osobna strona. Możesz wyłączyć sekcję cennika na landing page i zostawić tylko tę podstronę." />
      <section className="section">
        <div className="container grid pricing">
          {content.pricing.map((packageItem) => (
            <article className="card" key={packageItem.name}>
              <h3>{packageItem.name}</h3>
              <h2>{packageItem.price}</h2>
              {packageItem.features.map((feature) => <p key={feature}>✓ {feature}</p>)}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
