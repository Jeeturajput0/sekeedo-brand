"use client";

import Image from "next/image";
import { images } from "@/data/images";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

const hero = images.industry.oilGas;
import { CtaBanner } from "@/components/site/CtaBanner";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, RevealImage } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { industries } from "@/data/industries";
import { products } from "@/data/products";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { useCmsImageCatalog } from "@/hooks/use-cms-product-images";

function IndustriesPage() {
  const cmsImages = useCmsImageCatalog();
  return (
    <>
      <PageHero
        eyebrow="Industries we serve"
        title="Different work, different footwear."
        description="Eight sectors, each with its own demands. See what matters in yours and which SKEEDO models we suggest."
        image={hero}
      />

      <nav aria-label="Industries" className="border-b border-border bg-background">
        <ul className="container-page flex gap-2 overflow-x-auto py-4">
          {industries.map((ind) => (
            <li key={ind.slug} className="shrink-0">
              <a
                href={`#${ind.slug}`}
                className="inline-flex h-9 items-center rounded-full border border-border px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary-deep"
              >
                {ind.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div>
        {industries.map((ind, i) => {
          const recommended = products.filter((p) => p.industries.includes(ind.slug)).slice(0, 3);
          return (
            <section
              key={ind.slug}
              id={ind.slug}
              className={cn("py-8 lg:py-12", i % 2 === 1 && "bg-surface")}
            >
              <div className="container-page grid items-center gap-5 lg:grid-cols-2 lg:gap-10">
                <RevealImage
                  className={cn("overflow-hidden rounded-3xl", i % 2 === 1 && "lg:order-2")}
                >
                  <Image
                    src={cmsImages.industries[ind.slug]?.image || ind.image}
                    alt={`${ind.title} work environment`}
                    width={1200}
                    height={800}
                    className="aspect-[3/2] w-full object-cover"
                  />
                </RevealImage>
                <Reveal>
                  <p className="font-display text-sm font-bold text-primary-deep">
                    0{i + 1} / 0{industries.length}
                  </p>
                  <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">{ind.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                    {ind.description}
                  </p>

                  <h3 className="mt-4 text-sm font-bold uppercase tracking-[0.16em]">
                    Footwear needs
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {ind.needs.map((n) => (
                      <li key={n} className="flex items-start gap-3">
                        <Check className="mt-1 size-4 shrink-0 text-primary" />
                        {n}
                      </li>
                    ))}
                  </ul>

                  <h3 className="mt-4 text-sm font-bold uppercase tracking-[0.16em]">
                    Suggested models
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {recommended.map((p) => (
                      <li key={p.slug}>
                        <Link
                          href={`/products/${p.slug}`}
                          className="inline-flex items-center gap-2 rounded-full border border-border bg-card py-1.5 pl-1.5 pr-4 text-sm font-semibold transition-colors hover:border-primary"
                        >
                          <Image
                            src={p.image}
                            alt=""
                            width={64}
                            height={64}
                            className="size-8 rounded-full bg-surface object-cover"
                          />
                          {p.name}{" "}
                          <span className="font-normal text-muted-foreground">{p.sku}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <Button asChild variant="brand" size="pill" className="mt-4">
                    <Link
                      href={{
                        pathname: "/contact",
                        query: { type: "bulk", product: `${ind.title} requirement` },
                      }}
                    >
                      Enquire for {ind.title}
                      <ArrowRight />
                    </Link>
                  </Button>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      <CtaBanner />
    </>
  );
}

export default IndustriesPage;
