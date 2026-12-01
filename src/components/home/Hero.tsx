"use client";

import Image from "next/image";
import { images } from "@/data/images";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

const hero = images.hero;
import { Parallax } from "@/components/site/Parallax";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";
import { useCmsImageCatalog } from "@/hooks/use-cms-product-images";

const enter =
  "animate-in fade-in slide-in-from-bottom-6 fill-mode-both duration-1000 motion-reduce:animate-none";

export function Hero() {
  const cmsImages = useCmsImageCatalog();
  const banner = cmsImages.banners[0];
  const heroImage = banner?.desktopImage || hero;
  const mobileHeroImage = banner?.mobileImage || heroImage;

  return (
    <section className="relative isolate flex min-h-[44rem] items-end overflow-hidden bg-ink text-on-dark lg:max-h-[62rem] lg:min-h-svh">
      <Parallax
        className="absolute inset-0 -z-30"
        from={0}
        to={14}
        scale={1}
        start="top top"
        end="bottom top"
      >
        <Image
          src={mobileHeroImage}
          alt="Industrial workers in safety boots walking across a steel plant floor"
          fetchPriority="high"
          sizes="100vw"
          width={900}
          height={1200}
          className="hero-settle size-full object-cover object-center sm:hidden"
        />
        <Image
          src={heroImage}
          alt="Industrial workers in safety boots walking across a steel plant floor"
          fetchPriority="high"
          sizes="100vw"
          width={1536}
          height={1024}
          className="hero-settle hidden size-full object-cover object-[40%_center] sm:block"
        />
      </Parallax>
      <div
        className="absolute inset-0 -z-20 bg-linear-to-r from-ink/95 via-ink/60 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 -z-20 h-2/5 bg-linear-to-t from-ink to-transparent"
        aria-hidden="true"
      />
      <div
        className="glow-drift absolute -right-40 top-1/4 -z-10 size-[36rem] rounded-full bg-primary/25 blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-page pb-36 pt-40 lg:pb-44">
        <div className="max-w-3xl">
          <p
            className={`inline-flex items-center gap-2 rounded-full border border-on-dark/20 bg-on-dark/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-on-dark backdrop-blur-sm sm:text-sm sm:normal-case sm:tracking-normal ${enter}`}
          >
            <ShieldCheck className="size-4 shrink-0 text-primary-glow" />
            {site.tagline}
          </p>
          <h1 className="mt-7 text-[2.75rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
            <span className={`block ${enter} delay-100`}>Built for Safety.</span>
            <span className={`block ${enter} delay-200`}>
              Designed for <span className="text-brand-gradient">Every Workday.</span>
            </span>
          </h1>
          <p
            className={`mt-7 max-w-xl text-lg leading-relaxed text-on-dark-muted sm:text-xl ${enter} delay-300`}
          >
            Discover dependable industrial safety footwear designed to support professionals and
            businesses across demanding work environments.
          </p>
          <div className={`mt-5 flex flex-col gap-3 sm:flex-row ${enter} delay-500`}>
            <Button asChild variant="brand" size="xl">
              <Link href="/products">
                Explore Our Products
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="onDark" size="xl">
              <Link href="/contact?type=bulk">Request Bulk Enquiry</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
