import { content } from "@/data/content";
export function FAQ(){return <section className="section"><div className="container"><div className="eyebrow">FAQ</div><h2>Najczęstsze pytania</h2><div className="faq-list">{content.faq.map((item)=><details className="card" key={item.q}><summary><strong>{item.q}</strong></summary><p>{item.a}</p></details>)}</div></div></section>}
