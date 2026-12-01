
import { useLayoutEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { industries } from "@/data/industries";

gsap.registerPlugin(ScrollTrigger);

export function Industries() {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;

    if (!section || !viewport || !track) return;

    // Respect reduced motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      const getDistance = () =>
        Math.max(0, track.scrollWidth - viewport.clientWidth);

      gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",

        scrollTrigger: {
          trigger: section,
          start: "top top",

          // Pin duration depends on horizontal distance
          end: () => `+=${getDistance()}`,

          scrub: 1,

          pin: true,
          pinSpacing: true,

          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-background"
    >
      <div className="flex min-h-screen flex-col justify-center py-16 lg:py-20">

        {/* Section Heading */}
        <div className="container-page">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Industries We Serve"
              title="Footwear for the sectors that keep things running."
              description="Each industry puts different demands on footwear. Explore what matters in yours and the models we suggest."
            />
          </Reveal>
        </div>

        {/* Horizontal Scrolling Cards */}
        <div
          ref={viewportRef}
          className="mt-10 w-full overflow-hidden motion-reduce:overflow-x-auto"
        >
          <ul
            ref={trackRef}
            className="flex w-max gap-5 px-5 sm:gap-6 sm:px-8 lg:gap-7 lg:px-12"
          >
            {industries.map((ind, i) => (
              <li
                key={ind.slug}
                className="w-[82vw] max-w-[420px] shrink-0 sm:w-[420px]"
              >
                <Link
                  to="/industries"
                  hash={ind.slug}
                  className="group relative isolate flex h-[390px] flex-col justify-end overflow-hidden rounded-3xl bg-charcoal p-6 text-on-dark shadow-lg sm:h-[440px] sm:p-8 lg:h-[460px]"
                >
                  {/* Industry Image */}
                  <img
                    src={ind.image}
                    alt={`${ind.title} industrial workplace`}
                    loading="lazy"
                    width={1200}
                    height={800}
                    className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  {/* Dark Gradient */}
                  <div
                    className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/45 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Hover Overlay */}
                  <div
                    className="absolute inset-0 -z-10 bg-primary/0 transition-colors duration-500 group-hover:bg-black/20"
                    aria-hidden="true"
                  />

                  {/* Card Number */}
                  <span className="absolute left-7 top-7 z-10 grid size-11 place-items-center rounded-full border border-white/30 bg-black/20 text-sm font-bold text-white backdrop-blur-md">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* Matching footwear example */}
                  <div className="absolute right-5 top-5 z-10 w-36 overflow-hidden rounded-2xl border border-white/70 bg-background/95 p-2 shadow-xl sm:right-7 sm:top-7 sm:w-40">
                    <img
                      src={ind.shoeImage}
                      alt={ind.shoeImageAlt}
                      loading="lazy"
                      width={900}
                      height={900}
                      className="aspect-square w-full object-contain"
                    />
                    <p className="pt-1 text-center text-[9px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                      {ind.shoeImageLabel}
                    </p>
                  </div>

                  {/* Card Content */}
                  <div className="translate-y-3 transition-transform duration-500 group-hover:translate-y-0">

                    <span className="mb-3 inline-block rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                      Industry Solutions
                    </span>

                    <h3 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                      {ind.title}
                    </h3>

                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/80 sm:text-base">
                      {ind.description}
                    </p>

                    <span className="mt-6 inline-flex items-center gap-3 text-sm font-bold text-primary-glow">
                      Explore Industry

                      <span className="grid size-10 place-items-center rounded-full border border-white/30 transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                        <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </span>

                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Indicator */}
        <div className="container-page mt-8 flex items-center justify-between gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground sm:text-sm">
            Explore Our Industries
          </p>

          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-border sm:w-20" />

            <span className="text-xs font-medium text-muted-foreground">
              Scroll to explore
            </span>

            <ArrowRight className="size-4 text-primary" />
          </div>
        </div>

      </div>
    </section>
  );
}
