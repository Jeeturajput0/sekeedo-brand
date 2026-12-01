"use client";

import Image from "next/image";
import { images } from "@/data/images";
import { Footprints, Handshake, Headset, Layers, PackageCheck, Sparkles } from "lucide-react";

const why = images.why;
import { Reveal, RevealImage } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";

const features = [
  {
    icon: Footprints,
    title: "Workplace-Focused Footwear",
    text: "Styles developed around the conditions of industrial work areas.",
  },
  {
    icon: Layers,
    title: "Product Range",
    text: "Low-ankle, high-ankle, boots and specialised models in one range.",
  },
  {
    icon: Sparkles,
    title: "Comfort-Oriented Design",
    text: "Cushioning and fit considered for long shifts on your feet.",
  },
  {
    icon: Headset,
    title: "Business Support",
    text: "Clear answers on specifications, sizing and availability.",
  },
  {
    icon: PackageCheck,
    title: "Bulk Enquiry Assistance",
    text: "Quotations prepared around your headcount and schedule.",
  },
  {
    icon: Handshake,
    title: "Distributor Opportunities",
    text: "A partnership route for dealers serving industrial buyers.",
  },
];

export function WhyChoose() {
  return (
    <section className="section-y bg-surface">
      <div className="container-page grid gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="relative lg:col-span-5">
          <RevealImage className="h-full overflow-hidden rounded-3xl">
            <Image
              src={why}
              alt="Worker tightening the laces of a safety boot on a steel platform"
              width={800}
              height={1200}
              className="aspect-[4/5] size-full object-cover lg:aspect-auto"
            />
          </RevealImage>
          <Reveal
            delay={0.2}
            className="absolute inset-x-5 bottom-5 rounded-2xl bg-charcoal/90 p-6 text-on-dark backdrop-blur-md lg:inset-x-auto lg:-right-10 lg:bottom-10 lg:w-72"
          >
            <p className="font-display text-lg font-bold leading-snug">
              "The right pair is the one your team forgets they are wearing."
            </p>
            <p className="mt-3 text-sm text-on-dark-muted">Our design principle</p>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal>
            <SectionHeading
              eyebrow="Why choose SKEEDO"
              title="A footwear partner that understands how industry works."
              description="Businesses choose a safety footwear supplier for more than a product. They need a range that fits their roles and a team that responds."
            />
          </Reveal>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {features.map((f, i) => (
              <li key={f.title}>
                <Reveal
                  delay={0.06 * i}
                  className="group h-full rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-soft-orange text-primary-deep transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <f.icon className="size-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold tracking-normal">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
