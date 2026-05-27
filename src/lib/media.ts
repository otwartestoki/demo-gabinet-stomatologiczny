export type MediaValue = string | null | undefined;

export const FALLBACK_IMAGE = "/media/placeholders/placeholder.webp";

export function normalizeMediaPath(path: MediaValue, fallback = FALLBACK_IMAGE): string {
  if (!path || typeof path !== "string") return fallback;
  const trimmed = path.trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://") || trimmed.startsWith("/")) {
    return trimmed;
  }
  return `/${trimmed.replace(/^public\//, "")}`;
}

export function mediaAt(list: unknown, index: number, fallback = FALLBACK_IMAGE): string {
  if (Array.isArray(list)) return normalizeMediaPath(list[index], fallback);
  return fallback;
}

export function isSvg(path: string): boolean {
  return path.toLowerCase().split("?")[0].endsWith(".svg");
}
