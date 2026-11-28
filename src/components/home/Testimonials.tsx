import { ArrowLeft, ArrowRight, BadgeCheck, Pause, Play, Quote, Star, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";

import { Reveal } from "@/components/site/Reveal";
import { SampleNote, SectionHeading } from "@/components/site/SectionHeading";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { testimonials, testimonialsAreSamples } from "@/data/content";
import { cn } from "@/lib/utils";

const control =
  "grid size-12 cursor-pointer place-items-center rounded-full border border-line-dark text-on-dark transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground";

const AUTOPLAY_MS = 5000;

function initials(role: string) {
  return role
    .split(" ")
    .map((w) => w[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function Testimonials() {
  const [api, setApi] = useState<CarouselApi>();
  const [index, setIndex] = useState(0);
  const [snaps, setSnaps] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!api) return;
    const update = () => {
      setIndex(api.selectedScrollSnap());
      setSnaps(api.scrollSnapList().length);
    };
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!api || !playing || hovered) return;
    const id = setInterval(() => api.scrollNext(), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [api, playing, hovered]);

  const manual = (move: () => void) => {
    setPlaying(false);
    move();
  };

  return (
    <section className="relative isolate overflow-hidden bg-charcoal text-on-dark" aria-label="Customer reviews">
      <div className="grid-lines absolute inset-0 -z-10 opacity-40" aria-hidden="true" />
      <div
        className="absolute -left-40 top-0 -z-10 size-[32rem] rounded-full bg-primary/15 blur-[120px]"
        aria-hidden="true"
      />
      <div className="container-page section-y">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              tone="dark"
              eyebrow="Customer feedback"
              title="What buyers look for in a footwear partner."
              description="Plant heads, safety officers and procurement teams on what matters when they choose safety footwear."
            />
          </Reveal>
          {testimonialsAreSamples ? (
            <Reveal delay={0.1}>
              <SampleNote tone="dark">Demonstration content, not genuine customer reviews</SampleNote>
            </Reveal>
          ) : null}
        </div>

        <Reveal className="mt-12">
          <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}
          >
            <Carousel setApi={setApi} opts={{ align: "start", loop: true }} aria-label="Reviews">
              <CarouselContent className="-ml-5">
                {testimonials.map((t, i) => (
                  <CarouselItem key={t.role} className="pl-5 md:basis-1/2 lg:basis-1/3">
                    <figure
                      data-testid="review-card"
                      className={cn(
                        "group relative flex h-full cursor-grab flex-col overflow-hidden rounded-3xl border p-7 transition-[transform,border-color,background-color] duration-500 active:cursor-grabbing sm:p-8",
                        i === index
                          ? "border-primary/60 bg-on-dark/[0.07] shadow-lift"
                          : "border-line-dark bg-on-dark/[0.03] hover:border-on-dark/30",
                      )}
                    >
                      <Quote
                        className="absolute -right-3 -top-3 size-28 text-on-dark/[0.05] transition-transform duration-500 group-hover:scale-110"
                        aria-hidden="true"
                      />
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex gap-0.5" role="img" aria-label={`${t.rating} out of 5 stars`}>
                          {Array.from({ length: 5 }, (_, s) => (
                            <Star
                              key={s}
                              className={cn(
                                "size-4",
                                s < t.rating ? "fill-safety-yellow text-safety-yellow" : "text-on-dark/20",
                              )}
                            />
                          ))}
                        </div>
                        {t.verified ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-safety-yellow/15 px-3 py-1 text-xs font-semibold text-safety-yellow">
                            <BadgeCheck className="size-3.5" />
                            Verified B2B buyer
                          </span>
                        ) : (
                          <span className="rounded-full border border-line-dark px-3 py-1 text-xs font-medium text-on-dark-muted">
                            Sample review
                          </span>
                        )}
                      </div>

                      <blockquote className="mt-6 flex-1 font-display text-lg font-semibold leading-relaxed text-on-dark sm:text-xl">
                        “{t.quote}”
                      </blockquote>

                      <p className="mt-7 flex items-center gap-3 rounded-2xl border border-line-dark bg-ink/60 px-4 py-3 text-sm font-semibold text-on-dark">
                        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary/20 text-primary-glow">
                          <TrendingUp className="size-4" />
                        </span>
                        {t.highlight}
                      </p>

                      <figcaption className="mt-6 flex items-center gap-4 border-t border-line-dark pt-6">
                        <span
                          className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-gradient font-display text-sm font-extrabold text-primary-foreground"
                          aria-hidden="true"
                        >
                          {initials(t.role)}
                        </span>
                        <span className="min-w-0">
                          <span className="block font-display font-bold text-on-dark">
                            {t.role} <span className="font-medium text-on-dark-muted">· {t.industry}</span>
                          </span>
                          <span className="block truncate text-sm text-on-dark-muted">{t.company}</span>
                        </span>
                      </figcaption>
                    </figure>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
        </Reveal>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-1">
            {Array.from({ length: snaps }, (_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to review ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => manual(() => api?.scrollTo(i))}
                className="group/dot grid h-8 cursor-pointer place-items-center px-1"
              >
                <span
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    i === index ? "w-8 bg-primary" : "w-3 bg-on-dark/25 group-hover/dot:bg-on-dark/50",
                  )}
                />
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label={playing ? "Pause reviews" : "Play reviews"}
              className={control}
              onClick={() => setPlaying((p) => !p)}
            >
              {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
            </button>
            <button
              type="button"
              aria-label="Previous review"
              className={control}
              onClick={() => manual(() => api?.scrollPrev())}
            >
              <ArrowLeft className="size-5" />
            </button>
            <button type="button" aria-label="Next review" className={control} onClick={() => manual(() => api?.scrollNext())}>
              <ArrowRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
