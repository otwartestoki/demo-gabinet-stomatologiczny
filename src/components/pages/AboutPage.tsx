import { media } from "@/config/media";
import { content } from "@/data/content";
import { PageHero } from "./PageHero";

export function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Osobna podstrona" title={content.about.pageTitle} lead={content.about.pageLead} />
      <section className="section">
        <div className="container two-col">
          <div className="placeholder media-cover" style={{ backgroundImage: `url(${media.images.about})` }} />
          <div className="stack">
            {content.about.paragraphs.map((paragraph) => <p className="lead" key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </section>
    </>
  );
}
