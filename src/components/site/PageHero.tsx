"use client";

import Image from "next/image";
import type { ReactNode } from "react";

import { Eyebrow } from "@/components/site/SectionHeading";

const enter =
  "animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700 motion-reduce:animate-none";

/** Dark top band used by every inner page, so the transparent header always sits on a dark surface. */
export function PageHero({
  eyebrow,
  title,
  description,
  image,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  image?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-on-dark">
      {image ? (
        <Image
          src={image}
          alt=""
          fill
          fetchPriority="high"
          sizes="100vw"
          className="-z-20 object-cover opacity-45"
        />
      ) : (
        <div className="grid-lines absolute inset-0 -z-20 opacity-60" aria-hidden="true" />
      )}
      <div
        className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/85 to-ink/30"
        aria-hidden="true"
      />
      <div className="container-page pb-8 pt-18 lg:pb-12 lg:pt-22">
        <div className="max-w-3xl">
          <div className={enter}>
            <Eyebrow tone="dark">{eyebrow}</Eyebrow>
          </div>
          <h1
            className={`mt-5 text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl ${enter} delay-100`}
          >
            {title}
          </h1>
          {description ? (
            <p
              className={`mt-6 max-w-2xl text-lg leading-relaxed text-on-dark-muted ${enter} delay-200`}
            >
              {description}
            </p>
          ) : null}
          {children ? (
            <div className={`mt-9 flex flex-wrap gap-3 ${enter} delay-300`}>{children}</div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
