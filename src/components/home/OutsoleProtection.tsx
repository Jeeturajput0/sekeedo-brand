"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";

import { images } from "@/data/images";

/** Scroll-led visual study of a safety shoe stepping across an illustrative nail row. */
export function OutsoleProtection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const nailsRef = useRef<HTMLImageElement>(null);
  const shoeRef = useRef<HTMLImageElement>(null);
  const outsoleRef = useRef<HTMLImageElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled || !sectionRef.current || !stageRef.current) return;
        gsap.registerPlugin(ScrollTrigger);
        const stage = stageRef.current;
        const ctx = gsap.context(() => {
          gsap.set(nailsRef.current, { autoAlpha: 0, x: -24, y: 12 });
          gsap.set(shoeRef.current, {
            autoAlpha: 0,
            x: () => stage.clientWidth * 0.82,
            y: () => -stage.clientHeight * 0.82,
            rotation: 8,
          });
          gsap.set(outsoleRef.current, { autoAlpha: 0, y: 30, scale: 0.9 });
          gsap.set(copyRef.current, { autoAlpha: 0, y: 22 });

          const tl = gsap.timeline({
            defaults: { ease: "power2.inOut" },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: () => `+=${Math.round(window.innerHeight * 2.3)}`,
              pin: true,
              scrub: 0.35,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (progressRef.current) gsap.set(progressRef.current, { scaleX: self.progress });
                if (labelRef.current) {
                  labelRef.current.textContent =
                    self.progress < 0.28
                      ? "01 / 03 · THE NAIL ROW"
                      : self.progress < 0.76
                        ? "02 / 03 · THE STEP"
                        : "03 / 03 · THE OUTSOLE";
                }
              },
            },
          });

          tl.to(
            nailsRef.current,
            { autoAlpha: 1, x: 0, y: 0, duration: 0.4, ease: "power3.out" },
            0,
          )
            .to(shoeRef.current, { autoAlpha: 1, duration: 0.18 }, 0.34)
            .to(
              shoeRef.current,
              {
                x: 0,
                // Drop the sole to the visible nail tips at the stage bottom.
                y: () => stage.clientHeight * 0.1,
                rotation: 0,
                duration: 0.72,
                ease: "power2.in",
              },
              0.42,
            )
            // Hold the planted shoe over the nail points; the tread remains rigid.
            .to(
              shoeRef.current,
              { y: 2, duration: 0.08, yoyo: true, repeat: 1, ease: "power1.inOut" },
              1.15,
            )
            // Lift off the nail row and continue diagonally beyond the top-left.
            .to(
              shoeRef.current,
              {
                x: () => -stage.clientWidth * 0.92,
                y: () => -stage.clientHeight * 0.92,
                rotation: -5,
                duration: 0.72,
                ease: "power2.inOut",
              },
              1.55,
            )
            .to(nailsRef.current, { autoAlpha: 0.72, duration: 0.2 }, 1.98)
            .to(shoeRef.current, { autoAlpha: 0, duration: 0.1 }, 2.1)
            .to(nailsRef.current, { autoAlpha: 0, duration: 0.25 }, 2.12)
            .to(
              outsoleRef.current,
              { autoAlpha: 1, y: 0, scale: 1, duration: 0.55, ease: "power3.out" },
              2.2,
            )
            .to(copyRef.current, { autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out" }, 2.48);
        }, sectionRef);

        revert = () => ctx.revert();
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
        requestAnimationFrame(() => ScrollTrigger.refresh());
      },
    );

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="outsole-protection-heading"
      className="relative isolate h-svh min-h-[600px] overflow-hidden bg-ink text-on-dark"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,var(--color-charcoal-soft)_0%,var(--color-ink)_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/90 to-transparent"
      />

      <div className="absolute inset-x-0 top-0 z-30 flex items-start justify-between px-5 pt-5 sm:px-10 sm:pt-8">
        <div>
          <p className="font-display text-[10px] font-extrabold uppercase tracking-[0.34em]">
            SKEEDO
          </p>
          <p className="mt-1 text-[9px] uppercase tracking-[0.25em] text-on-dark-muted">
            Outsole protection / visual study
          </p>
        </div>
        <p
          ref={labelRef}
          className="text-right text-[9px] font-bold uppercase tracking-[0.2em] text-primary-glow motion-reduce:hidden"
        >
          01 / 03 · THE NAIL ROW
        </p>
      </div>

      <div className="absolute inset-0 grid place-items-center px-3 pb-10 pt-16 sm:px-8">
        <div ref={stageRef} className="relative h-full max-h-[760px] w-full max-w-[1240px]">
          <div
            aria-hidden="true"
            className="absolute bottom-[15%] left-1/2 h-7 w-[72%] -translate-x-1/2 rounded-full bg-background/20 blur-2xl"
          />

          <Image
            ref={nailsRef}
            src={images.impact.uprightNailRow}
            alt="A closely spaced row of 24 small upright steel nails with points facing upward"
            width={2150}
            height={451}
            draggable={false}
            className="absolute bottom-[-8%] left-1/2 z-10 w-[112%] -translate-x-1/2 scale-y-[0.98] object-contain motion-reduce:hidden"
          />

          <Image
            ref={shoeRef}
            src={images.impact.walkingSafetyShoe}
            alt="A worker's lower leg wearing a complete black lace-up industrial safety shoe, shown in side profile"
            width={1199}
            height={1312}
            draggable={false}
            className="absolute bottom-[15%] left-[28%] z-20 w-[min(72vw,590px)] origin-center object-contain drop-shadow-2xl motion-reduce:hidden"
          />

          <Image
            ref={outsoleRef}
            src={images.techSole}
            alt="Detailed close-up of a rugged safety footwear outsole and deep tread pattern"
            width={1200}
            height={800}
            draggable={false}
            className="absolute left-1/2 top-[13%] z-20 w-[min(96%,1120px)] -translate-x-1/2 rounded-[1.5rem] object-cover shadow-2xl ring-1 ring-line-dark [mask-image:linear-gradient(to_bottom,#000_0%,#000_48%,transparent_74%)] sm:top-[10%] sm:rounded-[2rem] motion-reduce:opacity-100"
          />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-20 h-[42%] " />
        </div>
      </div>

      <div
        ref={copyRef}
        className="absolute inset-x-0 bottom-[7%] z-30 flex flex-col items-center px-5 text-center motion-reduce:opacity-100"
      >
        <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[0.3em] text-primary-glow">
          Outsole nail resistance
        </p>
        <h2
          id="outsole-protection-heading"
          className="font-display text-3xl font-extrabold leading-tight sm:text-5xl lg:text-6xl"
        >
          Step with Confidence. Built for Protection.
        </h2>
        <p className="mt-3 max-w-2xl text-xs leading-relaxed text-on-dark-muted sm:text-sm">
          Engineered outsole protection for demanding industrial environments.
        </p>
        <p className="mt-2 text-[10px] text-on-dark-muted/75">
          Illustrative visual only; the shoe is representative, not a model-specific product photo.
          This is not a test result or certification.
        </p>
        <Link
          href="/products"
          className="mt-5 inline-flex min-h-11 items-center gap-3 rounded-full bg-primary px-6 py-3 font-display text-xs font-extrabold uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-primary-glow sm:text-sm"
        >
          Explore our safety footwear <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>

      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-40 h-[3px] bg-background/10">
        <span ref={progressRef} className="block h-full origin-left scale-x-0 bg-primary" />
      </div>
    </section>
  );
}
