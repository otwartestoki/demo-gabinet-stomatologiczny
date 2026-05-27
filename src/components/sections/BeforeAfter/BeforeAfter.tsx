import { content } from '@/config/content';
import { radiusClass } from '@/lib/style';

export default function BeforeAfter() {
  const beforeAfter = content.beforeAfter as {
    title?: string;
    text?: string;
    beforeLabel?: string;
    afterLabel?: string;
    before?: string;
    after?: string;
  };

  const beforeLabel = beforeAfter.beforeLabel || beforeAfter.before || 'Przed';
  const afterLabel = beforeAfter.afterLabel || beforeAfter.after || 'Po';

  return (
    <section className="section before-after-section bg-white" id="before-after">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-black uppercase tracking-[.2em] opacity-50">
            Przed / po
          </p>
          <h2 className="mt-4 text-4xl font-black tracking-[-.05em] md:text-5xl">
            {beforeAfter.title}
          </h2>
          <p className="mt-5 text-lg leading-8 opacity-70">
            {beforeAfter.text}
          </p>
        </div>

        <div className={`${radiusClass()} ba-wrap mx-auto mt-10 max-w-5xl`}>
          <div className="ba-image ba-image-after" aria-hidden="true" />
          <div className="ba-image ba-image-before" aria-hidden="true" />
          <div className="ba-label ba-label-before">{beforeLabel}</div>
          <div className="ba-label ba-label-after">{afterLabel}</div>
          <div className="ba-handle" aria-hidden="true">
            <span />
          </div>
          <input
            className="ba-range"
            type="range"
            min="0"
            max="100"
            defaultValue="50"
            aria-label="Porównanie przed i po"
          />
        </div>
      </div>
    </section>
  );
}
