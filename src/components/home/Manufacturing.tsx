"use client";

import { images } from "@/data/images";
const inspection = images.inspection;
const line = images.factoryLine;
import { Parallax } from "@/components/site/Parallax";
import { Reveal, RevealImage } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";

export const productionSteps = [
  {
    title: "Cutting and stitching",
    text: "Upper components are cut and stitched, with reinforcement at stress points.",
  },
  {
    title: "Lasting and sole attachment",
    text: "The upper is shaped over a last and the sole unit is attached.",
  },
  {
    title: "Inspection and packing",
    text: "Pairs are checked for finish, bonding and sizing before they are packed.",
  },
];

export function Manufacturing() {
  return (
    <section className="section-y bg-background">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Manufacturing & production"
            title="From cut leather to a finished, inspected pair."
            description="A look at the stages involved in producing safety footwear and the checks made along the way."
          />
        </Reveal>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <RevealImage className="relative overflow-hidden rounded-3xl lg:col-span-2">
            <Parallax>
              <img
                src={line}
                alt="Safety boot uppers moving along a footwear production line"
                loading="lazy"
                width={1536}
                height={1024}
                className="aspect-[4/3] size-full object-cover lg:aspect-auto lg:h-[30rem]"
              />
            </Parallax>
          </RevealImage>
          <div className="grid gap-4">
            <RevealImage delay={0.1} className="overflow-hidden rounded-3xl">
              <Parallax>
                <img
                  src={inspection}
                  alt="Inspector checking the stitching of a safety boot"
                  loading="lazy"
                  width={1200}
                  height={800}
                  className="aspect-[16/10] size-full object-cover"
                />
              </Parallax>
            </RevealImage>
            <Reveal delay={0.15} className="rounded-3xl bg-charcoal p-7 text-on-dark">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-glow">
                Quality process
              </p>
              <p className="mt-3 font-display text-xl font-bold leading-snug">
                Checks at each stage, so issues are caught before a pair leaves the line.
              </p>
            </Reveal>
          </div>
        </div>

        <ol className="mt-4 grid gap-4 md:grid-cols-3">
          {productionSteps.map((s, i) => (
            <li key={s.title}>
              <Reveal
                delay={0.07 * i}
                className="h-full rounded-3xl border border-border bg-surface p-7"
              >
                <span className="font-display text-sm font-bold text-primary-deep">
                  Stage 0{i + 1}
                </span>
                <h3 className="mt-3 text-xl font-bold tracking-normal">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
