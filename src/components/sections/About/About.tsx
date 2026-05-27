import { content } from "@/data/content";
export function About(){return <section className="section"><div className="container two-col"><div className="placeholder"/><div><div className="eyebrow">O projekcie</div><h2>{content.about.title}</h2><p className="lead">{content.about.text}</p></div></div></section>}
