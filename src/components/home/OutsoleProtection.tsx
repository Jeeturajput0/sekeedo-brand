import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";

import { images } from "@/data/images";

/** A scroll-led visual study of outsole protection; illustrative, not a test. */
export function OutsoleProtection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const nailRef = useRef<HTMLImageElement>(null);
  const weightRef = useRef<HTMLImageElement>(null);
  const soleRef = useRef<HTMLImageElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let cancelled = false;
    let revert: (() => void) | undefined;

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled || !sectionRef.current || !stageRef.current) return;
        gsap.registerPlugin(ScrollTrigger);
        const stage = stageRef.current;
        const ctx = gsap.context(() => {
          gsap.set(nailRef.current, { autoAlpha: 0, y: 30, scale: 0.92 });
          gsap.set(weightRef.current, { autoAlpha: 0, x: () => stage.clientWidth * 0.34, y: () => -stage.clientHeight * 0.26, rotation: 8 });
          gsap.set(soleRef.current, { autoAlpha: 0, y: () => -stage.clientHeight * 0.18, scale: 0.88 });
          gsap.set(copyRef.current, { autoAlpha: 0, y: 22 });
          gsap.set(labelRef.current, { autoAlpha: 0, y: 10 });

          const tl = gsap.timeline({
            defaults: { ease: "power2.inOut" },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: () => `+=${Math.round(window.innerHeight * 2.15)}`,
              pin: true,
              scrub: 0.35,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (progressRef.current) gsap.set(progressRef.current, { scaleX: self.progress });
                if (labelRef.current) {
                  labelRef.current.textContent = self.progress < 0.3 ? "01 / 03 · THE HAZARD" : self.progress < 0.69 ? "02 / 03 · THE IMPACT" : "03 / 03 · THE OUTSOLE";
                }
              },
            },
          });

          tl.to(nailRef.current, { autoAlpha: 1, y: 0, scale: 1, duration: 0.55, ease: "power3.out" }, 0)
            .to(labelRef.current, { autoAlpha: 1, y: 0, duration: 0.28 }, 0.12)
            .to(weightRef.current, { autoAlpha: 1, duration: 0.2 }, 0.7)
            .to(weightRef.current, { x: () => -stage.clientWidth * 0.12, y: () => -stage.clientHeight * 0.18, rotation: 0, duration: 0.75, ease: "power2.in" }, 0.82)
            .to(stage, { x: 4, y: -3, duration: 0.025, repeat: 5, yoyo: true, ease: "none" }, 1.56)
            .to(weightRef.current, { y: () => -stage.clientHeight * 0.14, duration: 0.1, ease: "power1.out" }, 1.57)
            .to(weightRef.current, { autoAlpha: 0, y: () => -stage.clientHeight * 0.12, duration: 0.34 }, 1.8)
            .to(nailRef.current, { autoAlpha: 0.35, duration: 0.3 }, 1.82)
            .to(soleRef.current, { autoAlpha: 1, y: 0, scale: 1, duration: 0.62, ease: "power3.out" }, 1.92)
            .to(labelRef.current, { autoAlpha: 0, duration: 0.15 }, 1.95)
            .to(copyRef.current, { autoAlpha: 1, y: 0, duration: 0.42, ease: "power2.out" }, 2.28);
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
    <section ref={sectionRef} aria-labelledby="outsole-protection-heading" className="relative isolate h-svh min-h-[600px] overflow-hidden bg-ink text-on-dark">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,var(--color-charcoal-soft)_0%,var(--color-ink)_72%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/90 to-transparent" />

      <div className="absolute inset-x-0 top-0 z-30 flex items-start justify-between px-5 pt-5 sm:px-10 sm:pt-8">
        <div>
          <p className="font-display text-[10px] font-extrabold uppercase tracking-[0.34em]">SKEEDO</p>
          <p className="mt-1 text-[9px] uppercase tracking-[0.25em] text-on-dark-muted">Outsole protection / visual study</p>
        </div>
        <p ref={labelRef} className="text-right text-[9px] font-bold uppercase tracking-[0.2em] text-primary-glow motion-reduce:hidden">01 / 03 · THE HAZARD</p>
      </div>

      <div className="absolute inset-0 grid place-items-center px-3 pb-10 pt-16 sm:px-8">
        <div ref={stageRef} className="relative h-full max-h-[720px] w-full max-w-[1240px]">
          <div aria-hidden="true" className="absolute bottom-[12%] left-1/2 h-7 w-[52%] -translate-x-1/2 rounded-full bg-background/20 blur-2xl" />
          <img ref={nailRef} src={images.impact.penetrationNail} alt="" aria-hidden="true" draggable={false} className="absolute bottom-[5%] left-1/2 z-10 h-[54%] max-h-[470px] w-auto -translate-x-1/2 object-contain drop-shadow-xl motion-reduce:opacity-100" />
          <img ref={weightRef} src={images.impact.penetrationWeight} alt="" aria-hidden="true" draggable={false} className="absolute left-[38%] top-[10%] z-20 w-[min(48%,540px)] drop-shadow-xl motion-reduce:hidden" />
          <img ref={soleRef} src={images.techSole} alt="Close-up of a deep-lug safety footwear outsole with textured anti-slip tread" draggable={false} className="absolute left-1/2 top-[20%] z-20 w-[min(96%,1120px)] -translate-x-1/2 rounded-[1.5rem] object-cover shadow-2xl ring-1 ring-line-dark sm:top-[14%] sm:rounded-[2rem] motion-reduce:opacity-100" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-20 h-[42%] bg-gradient-to-t from-ink via-ink/85 to-transparent" />
        </div>
      </div>

      <div ref={copyRef} className="absolute inset-x-0 bottom-[8%] z-30 flex flex-col items-center px-5 text-center motion-reduce:opacity-100">
        <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[0.3em] text-primary-glow">Outsole nail penetration protection</p>
        <h2 id="outsole-protection-heading" className="font-display text-3xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">Built to Resist. Designed to Protect.</h2>
        <p className="mt-3 max-w-2xl text-xs leading-relaxed text-on-dark-muted sm:text-sm">Advanced outsole protection helps defend against sharp objects in demanding industrial environments.</p>
        <p className="mt-2 text-[10px] text-on-dark-muted/75">Illustrative visual demonstration; performance depends on footwear model and is not a certification or test result.</p>
        <Link to="/products" className="mt-5 inline-flex min-h-11 items-center gap-3 rounded-full bg-primary px-6 py-3 font-display text-xs font-extrabold uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-primary-glow sm:text-sm">
          Explore our safety footwear <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>

      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-40 h-[3px] bg-white/10"><span ref={progressRef} className="block h-full origin-left scale-x-0 bg-primary" /></div>
    </section>
  );
}
