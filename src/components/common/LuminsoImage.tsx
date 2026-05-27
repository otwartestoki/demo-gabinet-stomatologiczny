import Image from "next/image";
import { normalizeMediaPath } from "@/lib/media";

type LuminsoImageProps = {
  src?: string | null;
  alt?: string;
  className?: string;
  priority?: boolean;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
};

export function LuminsoImage({
  src,
  alt = "",
  className,
  priority = false,
  fill = false,
  width = 1200,
  height = 800,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: LuminsoImageProps) {
  const safeSrc = normalizeMediaPath(src);

  if (fill) {
    return (
      <Image
        src={safeSrc}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={className}
      />
    );
  }

  return (
    <Image
      src={safeSrc}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      sizes={sizes}
      className={className}
    />
  );
}
