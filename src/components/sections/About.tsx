import Image from 'next/image';
import Link from 'next/link';

import { site } from '@/config/site';
import { content } from '@/data/content';
import { radiusClass } from '@/lib/style';
import { getButtonClass } from '@/lib/uiStyles';

const ABOUT_IMAGE = '/media/about/about-person.webp';

export default function About() {
  const aboutTitle = content.about?.title || site.about?.title || `O ${site.brand.name}`;
  const aboutText = content.about?.text || site.about?.text || site.description;

  return (
    <section id="about" className="section bg-[var(--soft)]">
      <div className="container grid items-center gap-10 md:grid-cols-[1fr_.78fr]">
        <div>
          <p className="text-sm font-black uppercase tracking-[.2em]" style={{ color: site.colors.primary }}>
            O nas
          </p>

          <h2 className="mt-4 max-w-2xl text-4xl font-black tracking-[-.05em] md:text-6xl">
            {aboutTitle}
          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-8 opacity-75">
            {aboutText}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/o-mnie" className={getButtonClass({ tone: 'primary' })}>
              Poznaj nas bliżej
            </Link>
            <Link href="/kontakt" className={getButtonClass({ tone: 'secondary' })}>
              Kontakt
            </Link>
          </div>
        </div>

        <div className={`${radiusClass()} card overflow-hidden p-3`}>
          <div className={`${radiusClass()} relative aspect-[4/5] w-full overflow-hidden bg-[var(--secondary)]`}>
            <Image
              src={ABOUT_IMAGE}
              alt={`O ${site.brand.name}`}
              fill
              sizes="(min-width: 768px) 38vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
