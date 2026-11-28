import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

import exploded from "@/assets/exploded.jpg";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { shoeFeatures } from "@/data/content";
import { cn } from "@/lib/utils";

export function InsideShoe() {
  const [activeId, setActiveId] = useState(shoeFeatures[0]?.id ?? "");

  const activeFeature = shoeFeatures.find((f) => f.id === activeId);

  return (
    <section className="section-y bg-sky">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Inside our safety shoes"
            title="Every layer has a job to do."
            description="Select a marker to see how each part of a safety shoe contributes to protection and comfort."
          />
        </Reveal>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
          <Reveal className="relative overflow-hidden rounded-3xl border border-sky-border bg-card shadow-card">
            <img
              src={exploded}
              alt="Exploded view of a safety shoe showing the toe cap, upper, insole, midsole and outsole"
              loading="lazy"
              width={1200}
              height={800}
              className="aspect-[3/2] w-full object-cover"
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
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="space-y-3">
              {shoeFeatures.map((f, i) => {
                const active = f.id === activeId;
                return (
                  <li
                    key={f.id}
                    className={cn(
                      "overflow-hidden rounded-2xl border bg-card transition-colors duration-300",
                      active ? "border-primary shadow-card" : "border-sky-border",
                    )}
                  >
                    <button
                      type="button"
                      aria-expanded={active}
                      onClick={() => setActiveId(f.id)}
                      className="flex w-full cursor-pointer items-center gap-4 px-5 py-4 text-left"
                    >
                      <span
                        className={cn(
                          "grid size-9 shrink-0 place-items-center rounded-full font-display text-sm font-bold transition-colors",
                          active ? "bg-primary text-primary-foreground" : "bg-sky text-sky-foreground",
                        )}
                      >
                        {i + 1}
                      </span>
                      <span className="font-display text-lg font-bold text-foreground">{f.title}</span>
                    </button>
                    <AnimatePresence initial={false}>
                      {active ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeOut" }}
                        >
                          <div className="px-5 pb-5 pl-[4.5rem]">
                            <p className="text-sm leading-relaxed text-muted-foreground">{f.description}</p>
                            <p className="mt-3 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                              <span className="font-semibold text-foreground">Shown on:</span>
                              {f.appliesTo.map((sku) => (
                                <span key={sku} className="rounded-full bg-surface px-2 py-0.5 font-medium text-foreground">
                                  {sku}
                                </span>
                              ))}
                            </p>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-sky-foreground">
              Features vary by model. Confirm the construction of a specific model against its datasheet.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
