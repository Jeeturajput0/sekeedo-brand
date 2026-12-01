"use client";

import Image from "next/image";
import { images } from "@/data/images";
const boots = images.category.boots;
import { Reveal, RevealImage } from "@/components/site/Reveal";
import { Eyebrow } from "@/components/site/SectionHeading";

const points = [
  {
    title: "Product-focused approach",
    text: "We concentrate on one thing: industrial safety footwear, and getting it right.",
  },
  {
    title: "Industrial understanding",
    text: "Our range is organised around real roles, floors and hazards.",
  },
  {
    title: "Quality attention",
    text: "Materials and construction are reviewed style by style.",
  },
  {
    title: "Business support",
    text: "Buyers get straightforward answers and practical help.",
  },
  {
    title: "Long-term partnerships",
    text: "We aim to be the supplier you return to, year after year.",
  },
  {
    title: "Bulk Order Assistance",
    text: "We help business buyers discuss product requirements and bulk procurement needs.",
  },
  {
    title: "Industry-specific Solutions",
    text: "Our footwear range supports different workplace environments and industrial applications.",
  },
  {
    title: "Reliable Communication",
    text: "We believe in transparent communication, responsive support and professional business relationships.",
  },
];

export function Difference() {
  return (
    <section className="section-y bg-soft-orange">
      <div className="container-page">
        <Reveal className="max-w-4xl">
          <Eyebrow>The SKEEDO difference</Eyebrow>
          <h2 className="mt-4 text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
            We make safety footwear.{" "}
            <span className="text-primary">Nothing else gets in the way.</span>
          </h2>
        </Reveal>

        <div className="mt-7 grid gap-5 lg:grid-cols-[1fr_1.15fr] lg:gap-8">
          <RevealImage className="relative overflow-hidden rounded-3xl">
            <Image
              src={boots}
              alt="Tan leather safety work boots on concrete"
              width={800}
              height={1200}
              className="aspect-[4/5] size-full object-cover lg:aspect-auto"
            />
            <p className="absolute inset-x-6 bottom-6 font-display text-2xl font-extrabold leading-tight text-on-dark">
              One focus.
              <br />
              Every working day.
            </p>
          </RevealImage>

          <ol className="divide-y divide-primary/20 self-center border-y border-primary/20">
            {points.map((p, i) => (
              <li key={p.title}>
                <Reveal
                  delay={0.06 * i}
                  className="group grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-6 py-3.5"
                >
                  <span className="font-display text-2xl font-extrabold text-primary transition-transform duration-300 group-hover:translate-x-1">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold tracking-normal sm:text-2xl">{p.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{p.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
