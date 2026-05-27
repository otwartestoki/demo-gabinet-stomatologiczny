"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { content } from "@/config/content";

type StatItem = {
  value: string | number;
  suffix?: string;
  label: string;
};

function isStatsObject(value: unknown): value is { items?: readonly StatItem[] } {
  return typeof value === "object" && value !== null && "items" in value;
}

function getStats(): StatItem[] {
  const statsSource = (content as { stats?: unknown }).stats;

  if (Array.isArray(statsSource)) {
    return [...(statsSource as StatItem[])];
  }

  if (isStatsObject(statsSource) && Array.isArray(statsSource.items)) {
    return [...statsSource.items];
  }

  return [];
}

function parseStatValue(value: string | number, suffix?: string) {
  const raw = `${value}${suffix || ""}`;
  const match = raw.match(/^(\D*)(\d+(?:[.,]\d+)?)(.*)$/);

  if (!match) {
    return {
      prefix: "",
      number: null as number | null,
      suffix: raw,
      decimals: 0,
    };
  }

  const [, prefix, numberPart, parsedSuffix] = match;
  const normalized = numberPart.replace(",", ".");
  const decimals = normalized.includes(".") ? normalized.split(".")[1].length : 0;

  return {
    prefix,
    number: Number(normalized),
    suffix: parsedSuffix,
    decimals,
  };
}

function AnimatedStatValue({
  value,
  suffix,
  start,
}: {
  value: string | number;
  suffix?: string;
  start: boolean;
}) {
  const parsed = useMemo(() => parseStatValue(value, suffix), [value, suffix]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!start || parsed.number === null) return;

    let frame = 0;
    const totalFrames = 36;
    const target = parsed.number;

    const tick = () => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setCurrent(target * eased);

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  }, [start, parsed.number]);

  if (parsed.number === null) return <>{String(value)}{suffix || ""}</>;

  return (
    <>
      {parsed.prefix}
      {current.toFixed(parsed.decimals)}
      {parsed.suffix}
    </>
  );
}

export default function Stats() {
  const stats = getStats();
  const ref = useRef<HTMLElement | null>(null);
  const [shouldAnimate, setShouldAnimate] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldAnimate(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  if (!stats.length) return null;

  return (
    <section ref={ref} className="section bg-white" id="stats">
      <div className="container">
        <div className="grid gap-5 md:grid-cols-3">
          {stats.map((stat) => (
            <div className="card stat" key={stat.label}>
              <strong>
                <AnimatedStatValue
                  value={stat.value}
                  suffix={stat.suffix}
                  start={shouldAnimate}
                />
              </strong>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
