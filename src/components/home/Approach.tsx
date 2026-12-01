"use client";

import Image from "next/image";
import { images } from "@/data/images";
const rnd = images.rnd;
import { Reveal, RevealImage } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";

export const approachSteps = [
  {
    title: "Understanding Workplace Requirements",
    text: "We start with the hazards, surfaces and shift patterns of the job.",
  },
  {
    title: "Product Design Considerations",
    text: "Shape, height and closure are set by how the footwear will be used.",
  },
  {
    title: "Material Selection",
    text: "Uppers, toe caps and soles are chosen for the working environment.",
  },
  {
    title: "Quality Attention",
    text: "Samples are reviewed for fit, finish and construction before release.",
  },
];

export function Approach() {
  return (
    <section className="section-y bg-surface">
      <div className="container-page grid items-center gap-7 lg:grid-cols-[0.85fr_1fr] lg:gap-10">
        <RevealImage className="relative overflow-hidden rounded-3xl">
          <Image
            src={rnd}
            alt="Product designer studying a safety boot prototype at a workbench"
            width={800}
            height={1200}
            className="aspect-[4/5] w-full object-cover"
          />
          <span className="absolute left-6 top-6 rounded-full bg-card px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-foreground shadow-card">
            Research &amp; Development
          </span>
        </RevealImage>

        <div>
          <Reveal>
            <SectionHeading
              eyebrow="Our approach"
              title="Development that starts on the shop floor."
              description="New styles begin with a question: what does this role need from its footwear? The answer guides every decision that follows."
            />
          </Reveal>
          <ol className="mt-5 grid gap-4 sm:grid-cols-2">
            {approachSteps.map((s, i) => (
              <li key={s.title}>
                <Reveal
                  delay={0.07 * i}
                  className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <span
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <span className="font-display text-4xl font-extrabold text-border transition-colors duration-300 group-hover:text-primary">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-bold tracking-normal">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
