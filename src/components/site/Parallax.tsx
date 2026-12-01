"use client";

import { useEffect, useRef, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Scroll-linked depth for photography (GSAP ScrollTrigger, loaded in the browser only).
 * The inner layer drifts from `from` to `to` percent while the frame crosses the viewport;
 * `scale` oversizes it so the frame never shows a gap. Skipped for reduced motion.
 */
export function Parallax({
  children,
  className,
  from = -7,
  to = 7,
  scale = 1.16,
  start = "top bottom",
  end = "bottom top",
}: {
  children: ReactNode;
  className?: string;
  from?: number;
  to?: number;
  scale?: number;
  start?: string;
  end?: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let revert: (() => void) | undefined;
    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled || !frame.current || !layer.current) return;
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
          gsap.fromTo(
            layer.current,
            { yPercent: from, scale },
            {
              yPercent: to,
              scale,
              ease: "none",
              scrollTrigger: { trigger: frame.current, start, end, scrub: 0.6 },
            },
          );
        });
        revert = () => ctx.revert();
      },
    );
    return () => {
      cancelled = true;
      revert?.();
    };
  }, [from, to, scale, start, end]);

  return (
    <div ref={frame} className={cn("overflow-hidden", className)}>
      <div ref={layer} data-parallax-layer className="size-full will-change-transform">
        {children}
      </div>
    </div>
  );
}
