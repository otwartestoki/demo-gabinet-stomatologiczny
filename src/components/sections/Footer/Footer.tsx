import { site } from "@/config/site";
export function Footer(){return <footer className="footer"><div className="container">© {new Date().getFullYear()} {site.name}. Strona zbudowana na starterze Luminso.</div></footer>}
