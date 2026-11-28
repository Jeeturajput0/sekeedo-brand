import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { industries } from "@/data/industries";
import { cn } from "@/lib/utils";

// Alternating wide and narrow tiles across a four-column grid.
const wide = new Set([0, 5, 6, 7]);

export function Industries() {
  return (
    <section className="section-y bg-background">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Industries we serve"
            title="Footwear for the sectors that keep things running."
            description="Each industry puts different demands on footwear. Explore what matters in yours and the models we suggest."
          />
        </Reveal>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind, i) => (
            <li key={ind.slug} className={cn(wide.has(i) && "lg:col-span-2")}>
              <Reveal delay={0.05 * (i % 4)} className="h-full">
                <Link
                  to="/industries"
                  hash={ind.slug}
                  className="group relative isolate flex h-72 flex-col justify-end overflow-hidden rounded-2xl bg-charcoal p-6 text-on-dark"
                >
                  <img
                    src={ind.image}
                    alt=""
                    loading="lazy"
                    width={1200}
                    height={800}
                    className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/40 to-transparent" aria-hidden="true" />
                  <div className="absolute inset-0 -z-10 bg-primary/0 transition-colors duration-500 group-hover:bg-ink/40" aria-hidden="true" />
                  <h3 className="text-xl font-extrabold">{ind.title}</h3>
                  <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-on-dark-muted">{ind.description}</p>
                  <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary-glow">
                    Explore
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
