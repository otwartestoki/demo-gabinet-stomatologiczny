"use client";

import { useState } from "react";
import Link from "next/link";
import { site } from "@/config/site";
import { media } from "@/config/media";

function getLogoSrc() {
  const cfg = site as any;
  const logo = media?.logo as any;

  return (
    logo?.light ||
    logo?.dark ||
    cfg?.logo ||
    cfg?.brand?.logo ||
    "/media/brand/logo.png"
  );
}

function getCompanyName() {
  return site?.brand?.name || site?.name || "Luminso";
}

function getNav() {
  const nav = (site as any)?.nav || [];

  if (Array.isArray(nav) && nav.length > 0) return nav;

  return [
    ["Start", "/"],
    ["O mnie", "/o-mnie"],
    ["Usługi", "/uslugi"],
    ["Cennik", "/cennik"],
    ["Galeria", "/galeria"],
    ["Kontakt", "/kontakt"],
  ];
}

function readNavItem(item: any) {
  return {
    label: Array.isArray(item) ? item[0] : item?.label || item?.name,
    href: Array.isArray(item) ? item[1] : item?.href || item?.url,
  };
}

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const logoSrc = getLogoSrc();
  const nav = getNav();
  const name = getCompanyName();
  const ctaLabel = (site as any)?.ctaLabel || (site as any)?.hero?.primaryCta || "Kontakt";
  const ctaHref = (site as any)?.hero?.primaryHref || "/kontakt";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex min-h-16 items-center justify-between gap-4 py-3">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-3"
            aria-label={`${name} — strona główna`}
            onClick={() => setIsOpen(false)}
          >
            <img
              src={logoSrc}
              alt={name}
              className="h-11 w-auto max-w-[180px] object-contain md:h-12 md:max-w-[240px]"
            />
          </Link>

          <nav className="hidden items-center gap-5 text-sm font-medium text-slate-700 md:flex" aria-label="Menu główne">
            {nav.map((item: any) => {
              const { label, href } = readNavItem(item);
              if (!label || !href) return null;

              return (
                <Link key={`${label}-${href}`} href={href} className="transition hover:text-slate-950">
                  {label}
                </Link>
              );
            })}
          </nav>

          <Link
            href={ctaHref}
            className="hidden shrink-0 rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800 md:inline-flex"
          >
            {ctaLabel}
          </Link>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-950 shadow-sm md:hidden"
            aria-label={isOpen ? "Zamknij menu" : "Otwórz menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((value) => !value)}
          >
            {isOpen ? "Zamknij" : "Menu"}
          </button>
        </div>

        {isOpen ? (
          <nav className="grid gap-2 border-t border-slate-200 py-4 md:hidden" aria-label="Menu mobilne">
            {nav.map((item: any) => {
              const { label, href } = readNavItem(item);
              if (!label || !href) return null;

              return (
                <Link
                  key={`${label}-${href}`}
                  href={href}
                  className="rounded-2xl px-4 py-3 text-base font-bold text-slate-800 transition hover:bg-slate-50"
                  onClick={() => setIsOpen(false)}
                >
                  {label}
                </Link>
              );
            })}

            <Link
              href={ctaHref}
              className="mt-2 rounded-2xl bg-slate-950 px-4 py-3 text-center text-base font-black text-white"
              onClick={() => setIsOpen(false)}
            >
              {ctaLabel}
            </Link>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
