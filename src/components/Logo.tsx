import Image from "next/image";
import Link from "next/link";

import { site } from "@/config/site";

export default function Logo() {
  const media = (site as any).media || {};
  const business = (site as any).business || {};
  const logo = media.logo || media.logoDark || media.logoLight;
  const name = business.name || (site as any).name || "Luminso";

  return (
    <Link href="/" className="flex shrink-0 items-center gap-3" aria-label={`${name} — strona główna`}>
      {logo ? (
        <Image
          src={logo}
          alt={name}
          width={220}
          height={90}
          priority
          className="h-14 w-auto max-w-[220px] object-contain md:h-16"
        />
      ) : (
        <span className="text-2xl font-black tracking-tight md:text-3xl">{name}</span>
      )}
    </Link>
  );
}
