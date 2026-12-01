"use client";

import Image from "next/image";
import { images } from "@/data/images";
const logoDark = images.logoDark;
const logoLight = images.logoLight;
import { cn } from "@/lib/utils";

/**
 * Official SKEEDO wordmark. `light` is the white-letter version for dark backgrounds,
 * `dark` the charcoal-letter version for light ones; both are stacked so the header can crossfade.
 */
/** `className` sets the image height (default 36-40px). */
export function Logo({
  className,
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  const img = cn(
    "col-start-1 row-start-1 w-auto max-w-none transition-opacity duration-300",
    className ?? "h-9 sm:h-10",
  );
  return (
    <span className="inline-grid">
      <Image
        src={logoDark}
        alt={tone === "dark" ? "SKEEDO" : ""}
        aria-hidden={tone === "dark" ? undefined : true}
        width={591}
        height={120}
        className={cn(img, tone === "dark" ? "opacity-100" : "opacity-0")}
      />
      <Image
        src={logoLight}
        alt={tone === "light" ? "SKEEDO" : ""}
        aria-hidden={tone === "light" ? undefined : true}
        width={591}
        height={120}
        className={cn(img, tone === "light" ? "opacity-100" : "opacity-0")}
      />
    </span>
  );
}
