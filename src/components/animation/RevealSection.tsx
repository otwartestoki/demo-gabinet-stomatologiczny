"use client";

import { useEffect, useRef, useState } from "react";
import { animations, type AnimationDirection } from "@/config/animations";

type RevealSectionProps = {
  children: React.ReactNode;
  direction?: AnimationDirection;
  className?: string;
};

function getTransform(direction: AnimationDirection, distance: number) {
  switch (direction) {
    case "left":
      return `translate3d(-${distance}px, 0, 0)`;
    case "right":
      return `translate3d(${distance}px, 0, 0)`;
    case "down":
      return `translate3d(0, -${Math.round(distance * 0.65)}px, 0)`;
    case "up":
    default:
      return `translate3d(0, ${Math.round(distance * 0.65)}px, 0)`;
  }
}

export function RevealSection({ children, direction = "up", className }: RevealSectionProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const cfg = animations.sections;
  const enabled = animations.enabled && cfg.enabled && animations.preset !== "none";

  useEffect(() => {
    if (!enabled) return;

    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (cfg.once) observer.unobserve(element);
        } else if (!cfg.once) {
          setIsVisible(false);
        }
      },
      { threshold: cfg.threshold }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [enabled, cfg.once, cfg.threshold]);

  if (!enabled) {
    return <>{children}</>;
  }

  const isPremium = animations.preset === "premium";
  const distance = isPremium ? Math.round(cfg.distance * 1.25) : cfg.distance;
  const duration = isPremium ? Math.round(cfg.durationMs * 1.15) : cfg.durationMs;

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translate3d(0, 0, 0)" : getTransform(direction, distance),
        transition: `opacity ${duration}ms ease, transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1)`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}
