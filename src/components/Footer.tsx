import { site } from "@/config/site";

export default function Footer() {
  return (
    <footer className="border-t py-8">
      <div className="container flex flex-col md:flex-row gap-3 justify-between text-sm text-gray-500">
        <p>
          © {new Date().getFullYear()} {site.brand.name}
        </p>

        <p>
          kontakt@luminso.pl • +48 500 000 000
        </p>
      </div>
    </footer>
  );
}