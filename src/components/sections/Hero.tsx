import Image from 'next/image';
import Link from 'next/link';

import { content } from '@/config/content';
import { media } from '@/config/media';
import { preset } from '@/config/presets';
import { site } from '@/config/site';
import { getButtonClass } from '@/lib/uiStyles';

type HeroPreset = {
  eyebrowStyle?: 'line' | 'pill' | 'plain';
  image?: string;
  imageAlt?: string;
  heroVariant?: string;
  variant?: string;
};

type FlexiblePreset = {
  heroVariant?: string;
  layout?: {
    heroVariant?: string;
  };
  hero?: HeroPreset;
};

type CtaValue =
  | string
  | {
      label?: string;
      href?: string;
    }
  | undefined;

const flexiblePreset = preset as FlexiblePreset;
const heroPreset = (preset.hero || {}) as HeroPreset;

function getCta(value: CtaValue, fallbackLabel: string, fallbackHref: string) {
  if (typeof value === 'string') {
    return {
      label: value,
      href: fallbackHref,
    };
  }

  return {
    label: value?.label || fallbackLabel,
    href: value?.href || fallbackHref,
  };
}

function Eyebrow({ light = false }: { light?: boolean }) {
  const style = heroPreset.eyebrowStyle || 'plain';

  if (style === 'line') {
    return (
      <div
        className={`mb-5 flex items-center gap-3 text-sm font-semibold uppercase tracking-[.2em] ${
          light ? 'text-white/80' : 'opacity-70'
        }`}
      >
        <span className="h-px w-12 bg-current" />
        <span>{content.hero.eyebrow}</span>
      </div>
    );
  }

  if (style === 'pill') {
    return (
      <div
        className="mb-5 inline-flex rounded-full px-4 py-2 text-sm font-black uppercase tracking-[.18em]"
        style={{
          backgroundColor: light ? 'rgba(255,255,255,.18)' : site.colors.secondary,
          color: light ? '#ffffff' : site.colors.primary,
        }}
      >
        {content.hero.eyebrow}
      </div>
    );
  }

  return (
    <p
      className="mb-5 text-sm font-black uppercase tracking-[.2em]"
      style={{ color: light ? '#ffffff' : site.colors.primary }}
    >
      {content.hero.eyebrow}
    </p>
  );
}

function getHeroVariant() {
  return (
    flexiblePreset.heroVariant ||
    flexiblePreset.layout?.heroVariant ||
    heroPreset.heroVariant ||
    heroPreset.variant ||
    'background-photo'
  );
}

export default function Hero() {
  const heroContent = content.hero as {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta?: CtaValue;
    secondaryCta?: CtaValue;
  };

  const image = heroPreset.image || media.images.hero || '/media/hero.webp';

  const imageAlt =
    heroPreset.imageAlt ||
    media.logo?.alt ||
    site.business?.name ||
    site.name ||
    'Hero image';

  const primaryCta = getCta(heroContent.primaryCta, 'Umów wizytę', '#contact');

  const secondaryCta = heroContent.secondaryCta
    ? getCta(heroContent.secondaryCta, 'Poznaj usługi', '/uslugi')
    : {
        label: 'Poznaj usługi',
        href: '/uslugi',
      };

  const variant = getHeroVariant();

  if (variant === 'background-photo' || variant === 'background' || variant === 'hero-background') {
    return (
      <section id="top" className="relative flex min-h-[90vh] items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-slate-950/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/45 to-slate-950/10" />
        </div>

        <div className="container relative z-10 py-24 text-white">
          <div className="max-w-3xl">
            <Eyebrow light />

            <h1 className="text-5xl font-black tracking-[-.06em] md:text-7xl">
              {heroContent.title}
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">
              {heroContent.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={primaryCta.href} className={getButtonClass({ tone: 'primary' })}>
                {primaryCta.label}
              </Link>

              <Link href={secondaryCta.href} className={getButtonClass({ tone: 'secondary' })}>
                {secondaryCta.label}
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section hero-section bg-[var(--soft)]" id="top">
      <div className="container grid items-center gap-10 md:grid-cols-[1.05fr_.95fr]">
        <div>
          <Eyebrow />

          <h1 className="max-w-4xl text-5xl font-black tracking-[-.06em] md:text-7xl">
            {heroContent.title}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 opacity-75">
            {heroContent.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={primaryCta.href} className={getButtonClass({ tone: 'primary' })}>
              {primaryCta.label}
            </Link>

            <Link href={secondaryCta.href} className={getButtonClass({ tone: 'secondary' })}>
              {secondaryCta.label}
            </Link>
          </div>
        </div>

        <div className="card overflow-hidden rounded-[var(--radius)] p-3">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(var(--radius)-.5rem)] bg-[var(--secondary)]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
