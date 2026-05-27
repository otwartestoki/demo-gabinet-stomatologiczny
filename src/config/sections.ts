import { preset } from './site';
import type { LandingSectionType } from './template';

export const sectionVisibility: Record<LandingSectionType, boolean> = {
  "hero": true,
  "partners": true,
  "stats": true,
  "services": true,
  "about": true,
  "process": true,
  "beforeAfter": true,
  "gallery": true,
  "blog": true,
  "reviews": true,
  "faq": true,
  "cta": true,
  "map": true,
  "contact": true,
};

export const sections = preset.sectionOrder
  .filter((type): type is LandingSectionType => type in sectionVisibility)
  .map((type) => ({ type, enabled: sectionVisibility[type] }));
