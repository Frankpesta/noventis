"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { MaterialIcon } from "@/components/shared/material-icon";
import { cn } from "@/lib/utils";

type SectorCardProps = {
  name: string;
  description: string;
  image: string;
  icon: string;
  href: string;
  index?: number;
  className?: string;
  /** Taller image + roomier layout (home page) */
  featured?: boolean;
};

export function SectorCard({
  name,
  description,
  image,
  icon,
  href,
  index = 0,
  className,
  featured = false,
}: SectorCardProps) {
  return (
    <motion.article
      className={cn("premium-card group flex h-full flex-col", className)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className={cn(
          "relative w-full overflow-hidden",
          featured ? "aspect-[16/11] min-h-[240px] sm:min-h-[300px] md:min-h-[340px]" : "aspect-[4/3]",
        )}
      >
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover object-center transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
          sizes={
            featured
              ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 560px"
              : "(max-width: 768px) 100vw, 25vw"
          }
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand/85 via-brand/20 to-transparent" />
        <div className={cn("absolute inset-x-0 bottom-0", featured ? "p-7 md:p-8" : "p-6")}>
          <div
            className={cn(
              "mb-3 inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 text-on-primary backdrop-blur-md",
              featured ? "h-12 w-12" : "h-10 w-10",
            )}
          >
            <MaterialIcon name={icon} className={featured ? "text-2xl" : "text-xl"} />
          </div>
          <h3
            className={cn(
              "font-semibold tracking-tight text-on-primary",
              featured ? "text-2xl md:text-3xl" : "text-xl",
            )}
          >
            {name}
          </h3>
        </div>
      </div>
      <div className={cn("flex flex-1 flex-col", featured ? "p-7 md:p-8 pt-6" : "p-6 pt-5")}>
        <p
          className={cn(
            "flex-1 leading-relaxed text-on-surface-variant",
            featured ? "text-base md:text-[1.05rem]" : "text-sm",
          )}
        >
          {description}
        </p>
        <Link
          href={href}
          className="mt-6 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.18em] text-foreground transition-colors group-hover:text-secondary"
        >
          Explore
          <MaterialIcon
            name="arrow_forward"
            className="text-sm transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </motion.article>
  );
}
