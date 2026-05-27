import { preset } from '@/config/presets';

export function radiusClass() {
  switch (preset.radius as string) {
    case 'none':
      return 'rounded-none';

    case 'sm':
      return 'rounded-lg';

    case 'md':
      return 'rounded-2xl';

    case 'xl':
      return 'rounded-[2rem]';

    default:
      return 'rounded-2xl';
  }
}

export function decorativeClass() {
  switch (preset.decorative as string) {
    case 'organic':
      return 'decor-organic';

    case 'medical':
      return 'decor-medical';

    case 'technical':
      return 'decor-technical';

    case 'geometric':
      return 'decor-geometric';

    default:
      return '';
  }
}

export function sectionBg(section?: string) {
  if (!section) return '';

  switch (section) {
    case 'hero':
      return 'bg-transparent';

    case 'services':
      return 'bg-white';

    case 'about':
      return 'bg-neutral-50';

    case 'stats':
      return 'bg-white';

    case 'gallery':
      return 'bg-neutral-50';

    case 'faq':
      return 'bg-white';

    case 'contact':
      return 'bg-neutral-50';

    case 'cta':
      return 'bg-gradient-to-br from-slate-900 to-slate-800';

    default:
      return '';
  }
}
