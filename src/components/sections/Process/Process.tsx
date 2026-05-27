import { content } from "@/data/content";
export function Process(){return <section className="section"><div className="container"><div className="eyebrow">Proces</div><h2>Jak powstaje strona</h2><div className="grid process">{content.process.map((p)=><div className="card" key={p}>{p}</div>)}</div></div></section>}
