"use client";

import Image from "next/image";
import { images } from "@/data/images";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  CircleCheck,
  Footprints,
  Layers3,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";

const exploded = images.exploded;
import { Reveal, RevealImage } from "@/components/site/Reveal";
import { shoeFeatures } from "@/data/content";
import { cn } from "@/lib/utils";

/** Icons are presentation only; feature copy and model applicability live in data/content.ts. */
const featureIcons: Record<string, LucideIcon> = {
  toe: ShieldCheck,
  upper: Layers3,
  comfort: Footprints,
  sole: CircleCheck,
  grip: Activity,
};

export function InsideShoe() {
  const [activeId, setActiveId] = useState(shoeFeatures[0]?.id ?? "");
  const activeFeature = shoeFeatures.find((f) => f.id === activeId);

  return (
    <section className="section-y relative overflow-hidden bg-soft-orange">
      <div
        className="pointer-events-none absolute -right-28 top-6 size-72 rounded-full bg-primary/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page relative">
        {/* Section heading */}
        <Reveal>
          <div className="mb-4 grid gap-4 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div>
              <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-primary-deep">
                <span className="h-[2px] w-8 rounded-full bg-primary" aria-hidden="true" />
                SKEEDO / Shoe Technology
              </p>
              <h2 className="mt-2 max-w-[18ch] font-display text-3xl font-extrabold leading-[1.1] text-foreground sm:text-4xl lg:text-[2.75rem]">
                Inside Our Safety Shoes
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground lg:ml-auto">
              Every detail matters. Explore the materials, protective features and construction
              elements that contribute to dependable industrial safety footwear.
            </p>
          </div>
        </Reveal>

        {/* Image + features */}
        <div className="grid items-start gap-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <Reveal className="relative">
            <div className="rounded-2xl border border-border bg-card p-2.5 shadow-card sm:p-3">
              <RevealImage className="relative aspect-[3/2] w-full overflow-hidden rounded-xl bg-card">
                <Image
                  src={exploded}
                  alt="Exploded view of a SEKEEDO industrial safety shoe showing its construction layers"
                  width={1200}
                  height={800}
                  className="aspect-[3/2] h-full w-full object-contain object-center"
                />
                {shoeFeatures.map((f, i) => {
                  const active = f.id === activeId;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      aria-label={`${i + 1}. ${f.title}`}
                      aria-pressed={active}
                      onClick={() => setActiveId(f.id)}
                      style={{ left: `${f.x}%`, top: `${f.y}%` }}
                      className={cn(
                        "absolute grid size-9 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full border-2 font-display text-sm font-bold shadow-lift transition-all duration-300 sm:size-11 sm:text-base",
                        active
                          ? "scale-110 border-primary-foreground bg-primary text-primary-foreground"
                          : "border-primary bg-card text-primary-deep hover:bg-soft-orange",
                      )}
                    >
                      <span
                        className={cn(
                          "absolute inset-0 -z-10 rounded-full motion-reduce:hidden",
                          active ? "animate-ping bg-primary/50" : "hotspot-pulse bg-primary/40",
                        )}
                        style={active ? undefined : { animationDelay: `${i * 0.45}s` }}
                        aria-hidden="true"
                      />
                      {i + 1}
                    </button>
                  );
                })}
                <AnimatePresence mode="wait" initial={false}>
                  {activeFeature ? (
                    <motion.p
                      key={activeFeature.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="pointer-events-none absolute bottom-3 left-3 hidden items-center gap-2 rounded-full bg-charcoal/90 px-4 py-2 text-sm font-semibold text-on-dark backdrop-blur-sm sm:inline-flex"
                    >
                      <span className="size-2 rounded-full bg-safety-yellow" aria-hidden="true" />
                      {activeFeature.title}
                    </motion.p>
                  ) : null}
                </AnimatePresence>
              </RevealImage>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
              <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
                Component breakdown
              </span>
              <span className="text-[10px] text-muted-foreground">
                Construction shown for illustration
              </span>
            </div>

            <div
              className="pointer-events-none absolute -bottom-3 -right-3 -z-10 size-24 rounded-br-2xl border-b-4 border-r-4 border-primary"
              aria-hidden="true"
            />
          </Reveal>

          {/* Feature cards */}
          <div className="space-y-2">
            {shoeFeatures.map((f, i) => {
              const Icon = featureIcons[f.id] ?? CircleCheck;
              const active = f.id === activeId;

              return (
                <Reveal key={f.id} delay={0.05 * i}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveId(f.id)}
                    className={cn(
                      "group flex w-full cursor-pointer items-start gap-3.5 rounded-xl border bg-card p-3.5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-card",
                      active ? "border-primary shadow-card" : "border-border",
                    )}
                  >
                    <span
                      className={cn(
                        "grid size-10 shrink-0 place-items-center rounded-lg transition-colors duration-300",
                        active
                          ? "bg-primary text-primary-foreground"
                          : "bg-primary/10 text-primary-deep group-hover:bg-primary group-hover:text-primary-foreground",
                      )}
                    >
                      <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline justify-between gap-3">
                        <span className="font-display text-sm font-bold text-foreground sm:text-base">
                          {f.title}
                        </span>
                        <span className="text-[10px] font-bold tracking-wider text-primary-deep/70">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </span>
                      <span className="mt-1 block text-xs leading-4 text-muted-foreground sm:text-sm">
                        {f.description}
                      </span>
                      <AnimatePresence initial={false}>
                        {active ? (
                          <motion.span
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                            className="mt-2 flex flex-wrap items-center gap-1.5 overflow-hidden text-xs text-muted-foreground"
                          >
                            <span className="font-semibold text-foreground">Shown on:</span>
                            {f.appliesTo.map((sku) => (
                              <span
                                key={sku}
                                className="rounded-full bg-surface px-2 py-0.5 font-medium text-foreground"
                              >
                                {sku}
                              </span>
                            ))}
                          </motion.span>
                        ) : null}
                      </AnimatePresence>
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <Reveal delay={0.2}>
          <div className="mt-4 flex flex-col justify-between gap-4 rounded-2xl bg-charcoal p-5 sm:flex-row sm:items-center sm:px-6">
            <div>
              <h3 className="font-display text-base font-bold text-on-dark sm:text-lg">
                Explore the Technology Behind Our Footwear
              </h3>
              <p className="mt-1 text-xs leading-6 text-on-dark-muted sm:text-sm">
                Discover product specifications, materials and safety features.
              </p>
            </div>

            <Link
              href="/technology"
              className="group inline-flex min-h-11 shrink-0 items-center justify-center gap-3 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition-all duration-300 hover:-translate-y-1 hover:bg-primary-glow"
            >
              Explore Shoe Technology
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
