export const DEFAULT_SERVICE_IMAGES = [
  "/media/services-1.webp",
  "/media/services-2.webp",
  "/media/services-3.webp",
] as const;

export type ServiceLike = {
  image?: string;
  media?: string;
  photo?: string;
  title?: string;
  name?: string;
  slug?: string;
  href?: string;
  description?: string;
  text?: string;
  desc?: string;
  price?: string;
};

export function getServiceImage(service: ServiceLike | undefined, index: number) {
  return (
    service?.image ||
    service?.media ||
    service?.photo ||
    DEFAULT_SERVICE_IMAGES[index % DEFAULT_SERVICE_IMAGES.length]
  );
}

export function normalizeService(service: ServiceLike, index: number) {
  const title = service.title || service.name || `Usługa ${index + 1}`;
  const slug = service.slug || slugify(title);

  return {
    ...service,
    title,
    slug,
    href: service.href || `/uslugi/${slug}`,
    image: getServiceImage(service, index),
    description: service.description || service.text || service.desc || "",
  };
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ł/g, "l")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
