import { content } from '@/config/content';

export default function HeroSection() {
  return (
    <section className="py-32 text-center">
      <div className="container">
        <p className="text-sm font-black uppercase tracking-[.2em] opacity-60">
          {content.hero.eyebrow}
        </p>

        <h1 className="mt-4 text-5xl font-black tracking-[-.06em] md:text-7xl">
          {content.hero.title}
        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-xl leading-8 opacity-75">
          {content.hero.description}
        </p>
      </div>
    </section>
  );
}
