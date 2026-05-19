import Image from "next/image";
import Link from "next/link";

import { LOGOS, SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

type SiteLogoProps = {
  className?: string;
  imageClassName?: string;
  /** Navy / brand surfaces — always use the dark-mode logo asset */
  onBrand?: boolean;
  priority?: boolean;
  linked?: boolean;
  size?: "header" | "footer" | "sheet";
};

const SIZE_STYLES = {
  header:
    "h-11 w-auto max-w-[min(100%,260px)] sm:h-12 md:h-[3.75rem] md:max-w-[300px] drop-shadow-[0_2px_12px_rgba(0,0,0,0.12)]",
  footer:
    "h-14 w-auto max-w-[min(100%,320px)] sm:h-16 md:h-[4.5rem] md:max-w-[360px] drop-shadow-[0_4px_20px_rgba(0,0,0,0.2)]",
  sheet: "h-12 w-auto max-w-[min(100%,260px)] sm:h-[3.25rem]",
} as const;

const IMAGE_DIMENSIONS = {
  header: { width: 400, height: 89 },
  footer: { width: 360, height: 100 },
  sheet: { width: 260, height: 72 },
} as const;

export function SiteLogo({
  className,
  imageClassName,
  onBrand = false,
  priority = false,
  linked = true,
  size = "header",
}: SiteLogoProps) {
  const logoAlt = SITE.name;
  const dims = IMAGE_DIMENSIONS[size];
  const sizeClass = cn(SIZE_STYLES[size], imageClassName);

  const images = onBrand ? (
    <Image
      src={LOGOS.dark}
      alt={logoAlt}
      width={dims.width}
      height={dims.height}
      priority={priority}
      className={cn(sizeClass, "object-contain object-left")}
    />
  ) : (
    <>
      <Image
        src={LOGOS.light}
        alt={logoAlt}
        width={dims.width}
        height={dims.height}
        priority={priority}
        className={cn(sizeClass, "object-contain object-left dark:hidden")}
      />
      <Image
        src={LOGOS.dark}
        alt={logoAlt}
        width={dims.width}
        height={dims.height}
        priority={priority}
        className={cn(sizeClass, "hidden object-contain object-left dark:block")}
      />
    </>
  );

  if (!linked) {
    return <span className={cn("inline-flex shrink-0 items-center", className)}>{images}</span>;
  }

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex shrink-0 items-center rounded-sm transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
      aria-label={`${SITE.name} home`}
    >
      {images}
    </Link>
  );
}
