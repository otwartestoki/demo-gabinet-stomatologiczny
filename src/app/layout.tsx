import type { Metadata } from "next";
import "./globals.css";

import { site } from "@/config/site";

export const metadata: Metadata = {
  title: site.seo?.title ?? site.name,
  description: site.seo?.description ?? site.description,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const vars = {
    "--primary": site.theme.primary,
    "--secondary": site.theme.secondary,
    "--accent": site.theme.accent,
    "--background": site.theme.background,
    "--foreground": site.theme.foreground,
  } as React.CSSProperties;

  return (
    <html lang="pl" data-scroll-behavior="smooth">
      <body style={vars}>{children}</body>
    </html>
  );
}
