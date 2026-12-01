"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { products } from "@/data/products";

const arrow =
  "grid size-12 cursor-pointer place-items-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-border disabled:hover:bg-card disabled:hover:text-foreground";

export function FeaturedProducts() {
  const [api, setApi] = useState<CarouselApi>();
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const featured = products.filter((p) => p.featured);

  useEffect(() => {
    if (!api) return;
    const update = () => {
      setCanPrev(api.canScrollPrev());
      setCanNext(api.canScrollNext());
    };
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  return (
    <section className="section-y overflow-hidden bg-surface">
      <div className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Featured SKEEDO products"
              title="Our own range, built for the working day."
              description="A selection from the SKEEDO catalogue. Open any model for specifications or request a bulk quotation."
            />
          </Reveal>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              aria-label="Previous products"
              className={arrow}
              disabled={!canPrev}
              onClick={() => api?.scrollPrev()}
            >
              <ArrowLeft className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Next products"
              className={arrow}
              disabled={!canNext}
              onClick={() => api?.scrollNext()}
            >
              <ArrowRight className="size-5" />
            </button>
          </div>
        </div>

        <Reveal className="mt-6">
          <Carousel setApi={setApi} opts={{ align: "start" }} aria-label="Featured products">
            <CarouselContent className="-ml-5 py-3">
              {featured.map((p) => (
                <CarouselItem key={p.slug} className="pl-5 sm:basis-1/2 lg:basis-1/3">
                  <ProductCard product={p} />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </Reveal>

        <div className="mt-5 flex justify-center">
          <Button asChild variant="dark" size="xl">
            <Link href="/products">
              View All Products
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
