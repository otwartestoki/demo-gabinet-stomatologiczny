import Image from 'next/image';
import { notFound } from 'next/navigation';

import PageShell from '@/components/pages/PageShell';
import { content } from '@/config/content';
import { pages } from '@/config/pages';
import { site } from '@/config/site';
import { radiusClass } from '@/lib/style';

const ABOUT_IMAGE = '/media/about/about-person.webp';

export default function AboutPage() {
  const aboutPage = pages.about as {
    enabled?: boolean;
    title?: string;
    subtitle?: string;
    intro?: string;
  };

  const aboutContent = content.about as {
    title?: string;
    text?: string;
    pageTitle?: string;
    pageLead?: string;
    paragraphs?: readonly string[];
  };

  if (aboutPage.enabled === false) notFound();

  const title =
    aboutContent.pageTitle ||
    aboutPage.title ||
    aboutContent.title ||
    'O nas';

  const lead =
    aboutContent.pageLead ||
    aboutPage.subtitle ||
    aboutPage.intro ||
    aboutContent.text ||
    site.description;

  const paragraphs =
    aboutContent.paragraphs && aboutContent.paragraphs.length > 0
      ? aboutContent.paragraphs
      : [aboutContent.text || lead];

  return (
    <PageShell>
      <section className="section bg-[var(--soft)]">
        <div className="container">
          <p
            className="text-sm font-black uppercase tracking-[.2em]"
            style={{ color: site.colors.primary }}
          >
            O nas
          </p>

          <h1 className="mt-4 max-w-4xl text-5xl font-black tracking-[-.06em] md:text-7xl">
            {title}
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 opacity-75">
            {lead}
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container grid gap-8 md:grid-cols-[.72fr_1fr]">
          <div>
            <p
              className="text-sm font-black uppercase tracking-[.2em]"
              style={{ color: site.colors.primary }}
            >
              Gabinet
            </p>

            <h2 className="mt-4 text-4xl font-black tracking-[-.05em] md:text-5xl">
              Kilka słów o miejscu
            </h2>

            <div className={`${radiusClass()} card mt-8 overflow-hidden p-3`}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(var(--radius)-.5rem)] bg-[var(--secondary)]">
                <Image
                  src={ABOUT_IMAGE}
                  alt={`O nas - ${site.business?.name || site.name}`}
                  fill
                  sizes="(min-width: 768px) 36vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className={`${radiusClass()} card grid gap-5 p-7 md:p-9`}>
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-lg leading-8 opacity-75">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
