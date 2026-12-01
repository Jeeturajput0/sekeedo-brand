"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { categories } from "@/data/products";
import { useCmsImageCatalog } from "@/hooks/use-cms-product-images";
import { cn } from "@/lib/utils";

export function Categories() {
  const cmsImages = useCmsImageCatalog();

  return (
    <section className="section-y bg-background">
      <div className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Product categories"
              title="Find the right footwear for every role."
              description="Five categories cover the main demands of industrial work, from plant floors to wet process areas."
            />
          </Reveal>
          <Link
            href="/products"
            className="group inline-flex shrink-0 items-center gap-2 font-semibold text-foreground hover:text-primary-deep"
          >
            View full catalogue
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {categories.map((c, i) => (
            <li
              key={c.slug}
              className={cn(i < 2 ? "lg:col-span-3" : "lg:col-span-2", i === 4 && "sm:col-span-2")}
            >
              <Reveal delay={0.06 * i} className="h-full">
                <Link
                  href={{ pathname: "/products", query: { category: c.slug } }}

                  className={cn(
                    "group relative isolate flex h-80 flex-col justify-end overflow-hidden rounded-3xl bg-charcoal p-7 text-on-dark",
                    i < 2 ? "lg:h-[26rem]" : "lg:h-96",
                  )}
                >
                  <Image
                    src={cmsImages.categories[c.slug]?.image || c.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="-z-20 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/50 to-transparent transition-opacity duration-500 group-hover:opacity-90"
                    aria-hidden="true"
                  />
                  <span className="absolute right-5 top-5 grid size-11 place-items-center rounded-full bg-on-dark/10 text-on-dark backdrop-blur-sm transition-colors duration-300 group-hover:bg-primary">
                    <ArrowUpRight className="size-5" />
                  </span>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-glow">
                    0{i + 1}
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold">{c.title}</h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-on-dark-muted">
                    {c.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-on-dark">
                    Explore Collection
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
