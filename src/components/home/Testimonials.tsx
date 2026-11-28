import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Pause,
  Play,
  Quote,
  Star,
  TrendingUp,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Reveal } from "@/components/site/Reveal";
import { SampleNote, SectionHeading } from "@/components/site/SectionHeading";
import { profileImagesAreSamples, testimonials, testimonialsAreSamples } from "@/data/content";
import { cn } from "@/lib/utils";

const control =
  "grid size-12 cursor-pointer place-items-center rounded-full border border-line-dark text-on-dark transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground";

const AUTOPLAY_MS = 5000;

function initials(role: string) {
  return role
    .split(" ")
    .map((word) => word[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

/** Shortest signed distance around the carousel, so the first and last cards stay neighbours. */
function fanOffset(index: number, active: number, total: number) {
  let offset = index - active;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

function ProfileAvatar({
  image,
  role,
  labelledSample,
}: {
  image?: string;
  role: string;
  labelledSample: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative size-[72px] shrink-0">
      <div className="size-full overflow-hidden rounded-full border-2 border-primary/40 bg-surface shadow-card ring-4 ring-primary/10">
        {image && !failed ? (
          <img
            src={image}
            alt={`Illustrative portrait for the ${role} profile`}
            loading="lazy"
            onError={() => setFailed(true)}
            className="size-full object-cover"
          />
        ) : (
          <span className="grid size-full place-items-center bg-brand-gradient font-display text-lg font-extrabold text-primary-foreground">
            {initials(role)}
          </span>
        )}
      </div>

      {labelledSample ? (
        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-primary px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-primary-foreground shadow-card">
          Sample
        </span>
      ) : null}
    </div>
  );
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  /** Start wide so server and first client render agree, then measure on mount. */
  const [viewportWidth, setViewportWidth] = useState(1280);
  const [stageHeight, setStageHeight] = useState<number | null>(null);
  const activeCardRef = useRef<HTMLDivElement>(null);

  const total = testimonials.length;

  const layout = viewportWidth < 640 ? "mobile" : viewportWidth < 1024 ? "tablet" : "desktop";
  // How many cards sit on each side of the centre card.
  const visibleDepth = viewportWidth < 640 ? 0 : viewportWidth < 1280 ? 1 : 2;
  const fanStep =
    viewportWidth < 640
      ? 0
      : viewportWidth < 1024
        ? Math.min(108, viewportWidth * 0.14)
        : Math.min(190, viewportWidth * 0.148);
  const scaleStep = layout === "tablet" ? 0.12 : 0.1;
  const depthY = layout === "tablet" ? 10 : 14;

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    setPlaying(!reducedMotion);
  }, []);

  useEffect(() => {
    const update = () => setViewportWidth(window.innerWidth);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  /* Let the active card define the stage height, so the profile row is never clipped. */
  useEffect(() => {
    const node = activeCardRef.current;
    if (!node) return;

    const update = () =>
      setStageHeight(Math.ceil(node.offsetHeight) + (layout === "mobile" ? 20 : 68));

    update();

    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, [index, layout]);

  useEffect(() => {
    if (!playing || hovered || total <= 1) return;

    const id = setInterval(() => {
      setIndex((current) => (current + 1) % total);
    }, AUTOPLAY_MS);

    return () => clearInterval(id);
  }, [playing, hovered, total]);

  const goTo = (next: number) => {
    if (!total) return;

    setPlaying(false);
    setIndex(((next % total) + total) % total);
  };

  const step = (by: number) => {
    goTo(index + by);
  };

  if (!total) return null;

  return (
    <section
      className="relative isolate overflow-hidden bg-charcoal text-on-dark"
      aria-label="Customer reviews"
    >
      {/* Existing background design */}
      <div className="grid-lines absolute inset-0 -z-10 opacity-40" aria-hidden="true" />

      <div
        className="absolute -left-40 top-0 -z-10 size-[32rem] rounded-full bg-primary/15 blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-page section-y">
        {/* Heading */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              tone="dark"
              eyebrow="Customer feedback"
              title="What buyers look for in a footwear partner."
              description="Plant heads, safety officers and procurement teams on what matters when they choose safety footwear."
            />
          </Reveal>

          {testimonialsAreSamples && (
            <Reveal delay={0.1}>
              <SampleNote tone="dark">
                Demonstration content, not genuine customer reviews
              </SampleNote>
            </Reveal>
          )}
        </div>

        {/* 3D fan carousel */}
        <Reveal className="mt-10 sm:mt-12">
          <div
            className="relative [perspective:1400px]"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setHovered(false);
              }
            }}
          >
            <div
              className="relative min-h-[540px] sm:min-h-[520px] lg:min-h-[560px]"
              style={{ minHeight: stageHeight ?? undefined }}
            >
              {testimonials.map((t, i) => {
                const offset = fanOffset(i, index, total);
                const distance = Math.abs(offset);
                const active = distance === 0;
                const visible = distance <= visibleDepth;

                return (
                  <div
                    key={`${t.role}-${t.company}`}
                    className="absolute left-1/2 top-0 w-[88%] max-w-[26rem] -translate-x-1/2 [transform-style:preserve-3d] sm:w-[420px] lg:w-[448px]"
                    style={{
                      zIndex: 50 - distance,
                      pointerEvents: visible ? "auto" : "none",
                    }}
                    aria-hidden={!visible}
                  >
                    <motion.div
                      ref={active ? activeCardRef : undefined}
                      initial={false}
                      animate={{
                        x: offset * fanStep,
                        y: active ? 0 : distance * depthY,
                        scale: active ? 1 : Math.max(0.6, 1 - distance * scaleStep),
                        rotateY: active ? 0 : offset * -10,
                        rotate: active ? 0 : offset * 1.2,
                        opacity: !visible ? 0 : active ? 1 : Math.max(0.35, 1 - distance * 0.22),
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 130,
                        damping: 24,
                        mass: 0.9,
                      }}
                      className="will-change-transform"
                    >
                      <figure
                        data-testid="review-card"
                        role="button"
                        tabIndex={visible ? 0 : -1}
                        aria-label={`Show review ${i + 1}`}
                        aria-current={active ? "true" : undefined}
                        onClick={() => goTo(i)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            goTo(i);
                          }
                        }}
                        className={cn(
                          "group relative flex min-h-[520px] cursor-pointer flex-col overflow-hidden rounded-[28px] border bg-card p-7 text-card-foreground shadow-card sm:min-h-[520px] sm:p-8",
                          active
                            ? "border-primary shadow-lift"
                            : "border-border hover:border-primary/60",
                        )}
                      >
                        {/* Brand accent + watermark */}
                        <span
                          className="absolute inset-x-0 top-0 h-1 bg-brand-gradient"
                          aria-hidden="true"
                        />
                        <Quote
                          className="absolute -right-3 -top-3 size-28 text-ink/5 transition-transform duration-500 group-hover:scale-110"
                          aria-hidden="true"
                        />

                        {/* Rating and badge */}
                        <div className="relative flex items-center justify-between gap-3">
                          <div
                            className="flex gap-0.5"
                            role="img"
                            aria-label={`${t.rating} out of 5 stars`}
                          >
                            {Array.from({ length: 5 }, (_, star) => (
                              <Star
                                key={star}
                                className={cn(
                                  "size-4 sm:size-5",
                                  star < t.rating
                                    ? "fill-safety-yellow text-safety-yellow"
                                    : "text-foreground/20",
                                )}
                              />
                            ))}
                          </div>

                          {t.verified ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary-deep">
                              <BadgeCheck className="size-4" />
                              Verified B2B buyer
                            </span>
                          ) : (
                            <span className="rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground">
                              Sample review
                            </span>
                          )}
                        </div>

                        {/* Review */}
                        <blockquote className="relative mt-7 flex-1 font-display text-base font-semibold leading-relaxed sm:mt-8 sm:text-lg lg:text-xl">
                          “{t.quote}”
                        </blockquote>

                        {/* Key highlight */}
                        <div className="mt-7 flex items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3.5 text-sm font-semibold sm:px-5">
                          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/15 text-primary-deep">
                            <TrendingUp className="size-5" />
                          </span>
                          <span>{t.highlight}</span>
                        </div>

                        {/* Customer profile */}
                        <figcaption className="mt-7 flex items-center gap-4 border-t border-border pt-6">
                          <ProfileAvatar
                            image={t.image}
                            role={t.role}
                            labelledSample={testimonialsAreSamples && profileImagesAreSamples}
                          />

                          <div className="min-w-0 flex-1">
                            <p className="font-display text-base font-bold sm:text-lg">{t.role}</p>
                            <p className="mt-1 text-sm text-muted-foreground">{t.industry}</p>
                            <p className="mt-1 truncate text-sm font-medium text-muted-foreground">
                              {t.company}
                            </p>
                          </div>
                        </figcaption>
                      </figure>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Navigation controls */}
        <div className="mt-4 flex flex-col items-center justify-between gap-5 sm:flex-row">
          {/* Pagination */}
          <div className="flex items-center gap-2">
            {testimonials.map((t, i) => (
              <button
                key={`${t.role}-${t.company}`}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to review ${i + 1}`}
                aria-current={index === i ? "true" : undefined}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  index === i ? "w-8 bg-primary" : "w-2 bg-on-dark/30 hover:bg-on-dark/60",
                )}
              />
            ))}
          </div>

          {/* Previous / Play / Next */}
          <div className="flex items-center gap-3">
            <span className="mr-2 text-sm font-semibold text-on-dark-muted tabular-nums">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>

            <button
              type="button"
              className={control}
              onClick={() => step(-1)}
              aria-label="Previous review"
            >
              <ArrowLeft className="size-5" />
            </button>

            <button
              type="button"
              className={control}
              onClick={() => setPlaying((current) => !current)}
              aria-label={playing ? "Pause autoplay" : "Play autoplay"}
            >
              {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
            </button>

            <button
              type="button"
              className={control}
              onClick={() => step(1)}
              aria-label="Next review"
            >
              <ArrowRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
