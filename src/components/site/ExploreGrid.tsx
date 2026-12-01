"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";

/** Image-led internal links shared by the About and Technology pages. */
export type ExploreItem = {
  title: string;
  text: string;
  to: "/products" | "/technology" | "/industries" | "/about" | "/contact";
  image: string;
};

export function ExploreGrid({
  eyebrow,
  title,
  description,
  items,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  items: ExploreItem[];
}) {
  return (
    <section className="section-y">
      <div className="container-page">
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        </Reveal>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={0.07 * i}>
              <Link
                href={item.to}
                className="group relative block h-72 overflow-hidden rounded-3xl bg-charcoal shadow-card"
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span
                  className="absolute inset-0 bg-linear-to-t from-ink via-ink/45 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute inset-x-0 bottom-0 block p-6 text-on-dark">
                  <span className="block font-display text-xl font-extrabold">{item.title}</span>
                  <span className="mt-1 block text-sm text-on-dark-muted">{item.text}</span>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary-glow">
                    Explore
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
