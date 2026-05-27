import { theme } from '@/config/theme';

type ButtonStyle =
  | 'default'
  | 'pill'
  | 'rounded'
  | 'square'
  | 'outline'
  | 'soft'
  | 'glass'
  | 'gradient'
  | 'minimal'
  | '3d'
  | 'underline'
  | 'neon';

type ShadowStyle = 'none' | 'soft' | 'medium' | 'strong' | 'glow';
type RadiusStyle = 'square' | 'rounded' | 'soft' | 'pill';
type InputStyle = 'default' | 'outline' | 'filled' | 'soft' | 'glass' | 'minimal';

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

const radiusMap: Record<RadiusStyle, string> = {
  square: 'rounded-none',
  rounded: 'rounded-xl',
  soft: 'rounded-2xl',
  pill: 'rounded-full',
};

const shadowMap: Record<ShadowStyle, string> = {
  none: 'shadow-none',
  soft: 'shadow-sm',
  medium: 'shadow-md',
  strong: 'shadow-xl',
  glow: 'shadow-[0_0_24px_color-mix(in_srgb,var(--primary)_35%,transparent)]',
};

function getThemeValue<T extends string>(key: string, fallback: T): T {
  const value = (theme as unknown as Record<string, unknown>)[key];
  return typeof value === 'string' && value ? (value as T) : fallback;
}

export function getButtonClass(options?: {
  style?: ButtonStyle;
  radius?: RadiusStyle;
  shadow?: ShadowStyle;
  tone?: 'primary' | 'secondary' | 'neutral';
  className?: string;
}) {
  const style = options?.style || getThemeValue<ButtonStyle>('buttonStyle', 'pill');
  const radius = options?.radius || getThemeValue<RadiusStyle>('buttonRadius', style === 'pill' ? 'pill' : 'soft');
  const shadow = options?.shadow || getThemeValue<ShadowStyle>('buttonShadow', 'none');
  const tone = options?.tone || 'primary';

  const base = 'inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold transition duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';

  const toneClass =
    tone === 'secondary'
      ? 'bg-white text-slate-900 border border-slate-200 hover:bg-slate-50'
      : tone === 'neutral'
        ? 'bg-slate-900 text-white hover:brightness-110'
        : 'bg-[var(--primary)] text-white hover:brightness-95';

  const styleClass: Record<ButtonStyle, string> = {
    default: toneClass,
    pill: toneClass,
    rounded: toneClass,
    square: toneClass,
    outline: 'border border-current bg-transparent text-current hover:bg-black/5',
    soft: 'bg-[color-mix(in_srgb,var(--primary)_12%,white)] text-[var(--primary)] hover:bg-[color-mix(in_srgb,var(--primary)_18%,white)]',
    glass: 'border border-white/30 bg-white/20 text-current backdrop-blur hover:bg-white/30',
    gradient: 'bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] text-white hover:brightness-105',
    minimal: 'px-0 py-0 text-[var(--primary)] hover:opacity-75',
    '3d': 'bg-[var(--primary)] text-white hover:translate-y-[1px]',
    underline: 'px-0 py-0 text-[var(--primary)] underline underline-offset-4 hover:opacity-75',
    neon: 'bg-slate-950 text-white ring-1 ring-white/15 hover:brightness-110',
  };

  return cx(
    base,
    styleClass[style] || styleClass.pill,
    style === 'square' ? radiusMap.square : radiusMap[radius],
    shadowMap[shadow],
    style === '3d' && shadow === 'none' && 'border-b-4 border-black/20',
    options?.className,
  );
}

export function getIconButtonClass(options?: {
  style?: ButtonStyle;
  radius?: RadiusStyle;
  shadow?: ShadowStyle;
  className?: string;
}) {
  return getButtonClass({
    style: options?.style,
    radius: options?.radius,
    shadow: options?.shadow,
    tone: 'secondary',
    className: cx('h-11 w-11 px-0 py-0', options?.className),
  });
}

export function getInputClass(options?: {
  style?: InputStyle;
  radius?: RadiusStyle;
  shadow?: ShadowStyle;
  className?: string;
}) {
  const style = options?.style || getThemeValue<InputStyle>('inputStyle', 'default');
  const radius = options?.radius || getThemeValue<RadiusStyle>('inputRadius', 'soft');
  const shadow = options?.shadow || getThemeValue<ShadowStyle>('inputShadow', 'none');

  const base = 'w-full px-4 py-4 text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-2 focus:ring-[var(--primary)] focus:ring-offset-1';

  const styleClass: Record<InputStyle, string> = {
    default: 'border border-slate-200 bg-white',
    outline: 'border border-current/25 bg-transparent',
    filled: 'border border-transparent bg-slate-100 focus:bg-white',
    soft: 'border border-transparent bg-[color-mix(in_srgb,var(--primary)_7%,white)]',
    glass: 'border border-white/30 bg-white/20 backdrop-blur',
    minimal: 'border-0 border-b border-slate-300 bg-transparent px-0 rounded-none focus:ring-0 focus:border-[var(--primary)]',
  };

  return cx(
    base,
    styleClass[style] || styleClass.default,
    style !== 'minimal' && radiusMap[radius],
    shadowMap[shadow],
    options?.className,
  );
}
