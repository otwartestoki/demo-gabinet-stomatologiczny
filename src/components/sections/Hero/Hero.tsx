import Link from "next/link";
import { content } from "@/data/content";

export function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="eyebrow">{content.hero.eyebrow}</div>
          <h1>{content.hero.title}</h1>
          <p className="lead">{content.hero.description}</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
            <Link className="btn" href="/kontakt">{content.hero.primaryCta}</Link>
            <Link className="btn secondary" href="/uslugi">{content.hero.secondaryCta}</Link>
          </div>
        </div>
        <div className="hero-visual" />
      </div>
    </section>
  );
}
