"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";

import { images } from "@/data/images";

/**
 * Scroll-controlled product study. Five transparent layers enter from four
 * directions, lock into the exact centre as one complete shoe, then a 200KG
 * anvil drops onto it. The strike is a visual demonstration only: the shoe is
 * never presented as certified or pass/fail rated.
 */

type LayerDef = {
  id: string;
  src: string;
  /** Resting position and size in the 1200 × 800 illustration canvas. */
  left: number;
  top: number;
  width: number;
  height: number;
  /** Entry offset from the assembled position, in canvas units. */
  enterX: number;
  enterY: number;
  enterRotate: number;
};

const LAYERS: LayerDef[] = [
  {
    id: "upper",
    src: images.impact.upper,
    left: 265,
    top: 25,
    width: 830,
    height: 335,
    enterX: 0,
    enterY: -430,
    enterRotate: -5,
  },
  {
    id: "toe",
    src: images.impact.toeCap,
    left: 80,
    top: 175,
    width: 175,
    height: 190,
    enterX: -430,
    enterY: -30,
    enterRotate: 12,
  },
  {
    id: "insole",
    src: images.impact.insole,
    left: 140,
    top: 369,
    width: 935,
    height: 106,
    enterX: 430,
    enterY: 0,
    enterRotate: -8,
  },
  {
    id: "midsole",
    src: images.impact.midsole,
    left: 135,
    top: 489,
    width: 945,
    height: 127,
    enterX: 0,
    enterY: 300,
    enterRotate: 6,
  },
  {
    id: "outsole",
    src: images.impact.outsole,
    left: 105,
    top: 630,
    width: 990,
    height: 159,
    enterX: 320,
    enterY: 300,
    enterRotate: -10,
  },
];

export function ShoeImpactExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const completeRef = useRef<HTMLImageElement>(null);
  const anvilRef = useRef<HTMLImageElement>(null);
  const layerRefs = useRef<(HTMLImageElement | null)[]>([]);
  const flashRef = useRef<HTMLDivElement>(null);
  const ringRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const introRef = useRef<HTMLDivElement>(null);
  const finalRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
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
        const unit = () => stage.getBoundingClientRect().width / 1200;
        const stageHeight = () => stage.getBoundingClientRect().height;
        const layers = layerRefs.current.filter((el): el is HTMLImageElement => Boolean(el));
        const rings = ringRefs.current.filter((el): el is HTMLSpanElement => Boolean(el));

        const ctx = gsap.context(() => {
          // Opening frame: components are off-stage, the finished shoe and
          // anvil are hidden, and only the studio is visible.
          gsap.set(layers, {
            autoAlpha: 0,
            x: (i) => (LAYERS[i]?.enterX ?? 0) * unit(),
            y: (i) => (LAYERS[i]?.enterY ?? 0) * unit(),
            rotation: (i) => LAYERS[i]?.enterRotate ?? 0,
            scale: 0.9,
          });
          gsap.set(completeRef.current, { autoAlpha: 0, scale: 1.04 });
          gsap.set(anvilRef.current, {
            autoAlpha: 0,
            xPercent: -50,
            yPercent: -100,
            y: () => stageHeight() * 0.16,
          });
          gsap.set(introRef.current, { autoAlpha: 0, y: 18 });
          gsap.set(finalRef.current, { autoAlpha: 0, y: 18 });
          gsap.set(veilRef.current, { autoAlpha: 0 });
          gsap.set(flashRef.current, { autoAlpha: 0 });
          gsap.set(rings, { autoAlpha: 0, scale: 0.2 });

          const tl = gsap.timeline({
            defaults: { ease: "power2.inOut" },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: () => `+=${Math.round(window.innerHeight * 2.2)}`,
              pin: true,
              pinSpacing: true,
              scrub: 0.3,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (progressRef.current) gsap.set(progressRef.current, { scaleX: self.progress });
                if (counterRef.current) {
                  const scene = self.progress < 0.5 ? 1 : self.progress < 0.86 ? 2 : 3;
                  counterRef.current.textContent = `0${scene} / 03`;
                }
              },
            },
          });

          // 1 · components sweep in from left / right / top / bottom.
          tl.to(introRef.current, { autoAlpha: 1, y: 0, duration: 0.3 }, 0)
            .to(introRef.current, { autoAlpha: 0, y: -12, duration: 0.22 }, 0.62)
            .to(layers, { autoAlpha: 1, duration: 0.14, stagger: 0.06 }, 0.06)
            .to(
              layers,
              {
                x: 0,
                y: 0,
                rotation: 0,
                scale: 1,
                duration: 0.92,
                stagger: 0.06,
                ease: "power3.out",
              },
              0.14,
            )

            // 2 · all five lock into the exact centre as one complete shoe.
            .to(layers, { scale: 1.02, duration: 0.1, ease: "power2.out" }, 1.06)
            .to(completeRef.current, { autoAlpha: 1, duration: 0.14 }, 1.14)
            .to(layers, { autoAlpha: 0, duration: 0.14 }, 1.14)
            .to(completeRef.current, { scale: 1, duration: 0.16, ease: "power2.out" }, 1.2)

            // 3 · the 200KG anvil appears above the shoe and drops onto it.
            .to(anvilRef.current, { autoAlpha: 1, duration: 0.12 }, 1.5)
            .to(
              anvilRef.current,
              { y: () => stageHeight() * 0.4, duration: 0.7, ease: "power2.in" },
              1.62,
            )
            .to(flashRef.current, { autoAlpha: 0.85, duration: 0.03 }, 2.32)
            .to(flashRef.current, { autoAlpha: 0, duration: 0.12 }, 2.35)
            .fromTo(
              rings,
              { autoAlpha: 0.8, scale: 0.2 },
              {
                autoAlpha: 0,
                scale: 1.6,
                duration: 0.3,
                stagger: 0.05,
                ease: "power2.out",
                immediateRender: false,
              },
              2.32,
            )
            .to(stage, { x: 5, y: -4, duration: 0.03, repeat: 5, yoyo: true, ease: "none" }, 2.32)
            .to(completeRef.current, { scaleY: 0.95, duration: 0.04, repeat: 3, yoyo: true }, 2.32)
            // Anvil rebounds and rests clearly above the shoe.
            .to(
              anvilRef.current,
              { y: () => stageHeight() * 0.16, duration: 0.34, ease: "power2.out" },
              2.36,
            )

            // 4 · exact closing copy.
            .to(veilRef.current, { autoAlpha: 1, duration: 0.34 }, 2.55)
            .to(finalRef.current, { autoAlpha: 1, y: 0, duration: 0.38, ease: "power2.out" }, 2.6);
        }, sectionRef);
        revert = () => ctx.revert();

        // Other homepage sections also pin. Recalculate after this pin spacer
        // is in the DOM so their start positions stay in sync.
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
      aria-labelledby="impact-heading"
      className="relative isolate h-svh min-h-[600px] overflow-hidden bg-[#fff] text-on-dark"
    >
      {/* Studio environment */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,#262626_0%,#191919_38%,#111111_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(#ffffff0a_1px,transparent_1px),linear-gradient(90deg,#ffffff0a_1px,transparent_1px)] [background-size:88px_88px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0c0c0c] to-transparent"
      />

      {/* HUD */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-40 flex items-start justify-between px-5 pt-5 sm:px-10 sm:pt-8">
        <div>
          <p className="font-display text-[10px] font-extrabold uppercase tracking-[0.34em] text-on-dark">
            SKEEDO
          </p>
          <p className="mt-1 text-[9px] uppercase tracking-[0.28em] text-on-dark-muted">
            Product study / impact series
          </p>
        </div>
        <div className="text-right">
          <span
            ref={counterRef}
            className="font-display text-[10px] font-bold uppercase tracking-[0.24em] text-on-dark-muted"
          >
            01 / 03
          </span>
          <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-on-dark-muted">
            Scroll to explore
          </p>
        </div>
      </div>

      {/* Opening caption */}
      <div
        ref={introRef}
        className="pointer-events-none absolute left-5 top-[15%] z-20 max-w-[19ch] sm:left-10 sm:top-[17%] motion-reduce:hidden"
      >
        <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-[#f4512c]">
          <span className="h-px w-8 bg-[#f4512c]" aria-hidden="true" />
          Industrial footwear
        </p>
        <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.05] sm:text-5xl lg:text-[3.6rem]">
          Engineered for the demands of industry.
        </h2>
      </div>

      {/* Centred animation stage */}
      <div className="absolute inset-0 z-10 grid place-items-center">
        <div
          ref={stageRef}
          className="relative aspect-[3/2] w-[min(112vw,1100px)] sm:w-[min(96vw,1100px)]"
        >
          {/* spotlight + floor shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 size-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#5a5a5a55_0%,#2a2a2a33_42%,transparent_70%)] blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[7%] left-1/2 h-[5%] w-[58%] -translate-x-1/2 rounded-full bg-black/70 blur-xl"
          />

          {/* Individual construction components */}
          <div className="absolute inset-0">
            {LAYERS.map((layer, i) => (
              <Image
                key={layer.id}
                ref={(el) => {
                  layerRefs.current[i] = el;
                }}
                src={layer.src}
                alt=""
                aria-hidden="true"
                width={layer.width}
                height={layer.height}
                draggable={false}
                className="absolute h-auto select-none opacity-0 brightness-[1.55] contrast-[1.1] [filter:drop-shadow(0_0_2px_rgba(255,255,255,0.7))_drop-shadow(0_14px_22px_rgba(0,0,0,0.65))] will-change-transform"
                style={{
                  left: `${layer.left / 12}%`,
                  top: `${layer.top / 8}%`,
                  width: `${layer.width / 12}%`,
                  maxWidth: "none",
                }}
              />
            ))}
          </div>

          {/* The fully assembled shoe — the final, persistent frame */}
          <Image
            ref={completeRef}
            src={images.impact.complete}
            alt=""
            aria-hidden="true"
            width={834}
            height={486}
            draggable={false}
            className="pointer-events-none absolute left-[10%] top-[16%] w-[80%] select-none opacity-0 brightness-[1.18] drop-shadow-[0_20px_28px_rgba(0,0,0,0.85)] will-change-transform motion-reduce:opacity-100"
          />

          {/* 200KG anvil, held above the shoe before and after the strike */}
          <Image
            ref={anvilRef}
            src={images.impact.anvil}
            alt=""
            aria-hidden="true"
            width={640}
            height={520}
            draggable={false}
            className="pointer-events-none absolute left-[32%] top-[6%] z-40 w-[20%] select-none opacity-0 drop-shadow-[0_18px_24px_rgba(0,0,0,0.85)] will-change-transform motion-reduce:left-[22%] motion-reduce:top-[2%] motion-reduce:opacity-100"
          />

          {/* impact rings + brief flash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[32%] top-[46%] z-30 size-[24%] -translate-x-1/2 -translate-y-1/2"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                ref={(el) => {
                  ringRefs.current[i] = el;
                }}
                className="absolute inset-0 rounded-full border-2 border-[#f4512c] opacity-0 shadow-[0_0_24px_#f4512c66]"
              />
            ))}
          </div>
          <div
            ref={flashRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-[32%] top-[46%] z-30 size-[20%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,#ffffff_0%,#f4512c_38%,transparent_72%)] opacity-0 blur-md"
          />
        </div>
      </div>

      {/* Final copy */}
      <div
        ref={veilRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[40%] bg-gradient-to-t from-[#111111] via-[#111111]/85 to-transparent motion-safe:opacity-0"
      />
      <div
        ref={finalRef}
        className="pointer-events-none absolute inset-x-0 bottom-[7%] z-30 flex flex-col items-center px-5 text-center motion-safe:opacity-0"
      >
        <h2
          id="impact-heading"
          className="max-w-[24ch] font-display text-2xl font-extrabold leading-[1.08] sm:text-4xl lg:text-[3rem]"
        >
          Engineered for workplace protection.
        </h2>
        <p className="mt-3 max-w-xl text-xs leading-relaxed text-on-dark-muted sm:text-sm">
          Explore the details behind SEKEEDO industrial safety footwear.
        </p>
        <Link
          href="/products"
          className="pointer-events-auto mt-5 inline-flex min-h-11 items-center gap-3 rounded-full bg-[#f4512c] px-6 py-3 font-display text-xs font-extrabold uppercase tracking-[0.16em] text-on-dark transition-colors duration-300 hover:bg-[#ff6a00] sm:text-sm"
        >
          Explore our products
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>

      {/* scroll progress rail */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-50 h-[3px] bg-white/10">
        <span ref={progressRef} className="block h-full origin-left scale-x-0 bg-[#f4512c]" />
      </div>
    </section>
  );
}
