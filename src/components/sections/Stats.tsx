"use client";

import { site } from '@/config/site';
import { useEffect, useRef, useState } from 'react';
import Reveal from '../ui/Reveal';
import { radiusClass, sectionBg } from '@/lib/style';

function easeOutCubic(value: number) {
  return 1 - Math.pow(1 - value, 3);
}

function Count({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    let frame = 0;
    const startedAt = performance.now();
    const duration = 1200;

    const animate = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      setCurrent(value * easeOutCubic(progress));

      if (progress < 1) frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [started, value]);

  const decimals = Number.isInteger(value) ? 0 : 1;

  return (
    <span ref={ref}>
      {current.toLocaleString('pl-PL', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section id="stats" className={`section ${sectionBg('stats')}`}>
      <div className="container grid gap-4 md:grid-cols-4">
        {site.stats.map((stat, index) => (
          <Reveal key={stat.label} from={index % 2 ? 'right' : 'left'}>
            <div className={`${radiusClass()} card p-7`}>
              <div className="text-4xl font-black">
                <Count value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-2 opacity-70">{stat.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
