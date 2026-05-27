import type { Metadata } from "next";
import { site } from "./site";
import { media } from "./media";

export type SeoConfig = {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
  ogImage?: string;
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";

export const seo = {
  default: {
    siteName: site.name,
    locale: "pl_PL",
    type: "website",
  },
  landing: {
    title: `${site.name} | ${site.businessType} ${site.city}`,
    description: `Nowoczesna, przejrzysta strona dla firmy: ${site.businessType}. Oferta, opinie, cennik i szybki kontakt w jednym miejscu.`,
    path: "/",
    ogImage: media.openGraph.default,
  },
  pages: {
    about: {
      title: `O mnie | ${site.name}`,
      description: `Poznaj firmę ${site.name}, doświadczenie, podejście do klienta i sposób pracy.`,
      path: "/o-mnie",
      ogImage: media.openGraph.default,
    },
    services: {
      title: `Usługi | ${site.name}`,
      description: `Sprawdź usługi oferowane przez ${site.name}. Przejrzysta oferta, zakres współpracy i najważniejsze informacje dla klienta.`,
      path: "/uslugi",
      ogImage: media.openGraph.default,
    },
    pricing: {
      title: `Cennik | ${site.name}`,
      description: `Zobacz przykładowe pakiety i ceny usług ${site.name}.`,
      path: "/cennik",
      ogImage: media.openGraph.default,
    },
    contact: {
      title: `Kontakt | ${site.name}`,
      description: `Skontaktuj się z ${site.name}. Telefon, email, adres, formularz i social media.`,
      path: "/kontakt",
      ogImage: media.openGraph.default,
    },
    faq: {
      title: `FAQ | ${site.name}`,
      description: `Najczęstsze pytania i odpowiedzi dotyczące usług ${site.name}.`,
      path: "/faq",
      ogImage: media.openGraph.default,
    },
  },
} as const;

export function buildMetadata(config: SeoConfig): Metadata {
  const canonicalUrl = new URL(config.path, siteUrl).toString();
  const ogImageUrl = config.ogImage ? new URL(config.ogImage, siteUrl).toString() : undefined;

  return {
    title: config.title,
    description: config.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: config.title,
      description: config.description,
      url: canonicalUrl,
      siteName: seo.default.siteName,
      locale: seo.default.locale,
      type: seo.default.type,
      images: ogImageUrl ? [{ url: ogImageUrl, width: 1200, height: 630, alt: config.title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: config.title,
      description: config.description,
      images: ogImageUrl ? [ogImageUrl] : undefined,
    },
    robots: config.noIndex ? { index: false, follow: false } : { index: true, follow: true },
  };
}
