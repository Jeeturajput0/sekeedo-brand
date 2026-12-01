"use client";

import { Briefcase, Handshake, Layers, ShieldCheck } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";

const items = [
  {
    icon: ShieldCheck,
    title: "Industrial Safety Focus",
    text: "Footwear made for real work areas, not adapted from casual styles.",
  },
  {
    icon: Briefcase,
    title: "Business-Oriented Solutions",
    text: "Quotations, size runs and supply planned around company needs.",
  },
  {
    icon: Layers,
    title: "Product Range",
    text: "Shoes, boots and specialised styles in one coordinated catalogue.",
  },
  {
    icon: Handshake,
    title: "Distributor Partnerships",
    text: "We work with dealers and distributors who serve industrial buyers.",
  },
];

export function Trust() {
  return (
    <section aria-label="Brand highlights" className="relative z-10 -mt-10">
      <div className="container-page">
        <Reveal>
          <ul className="grid overflow-hidden rounded-3xl border border-border bg-card shadow-lift sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item) => (
              <li
                key={item.title}
                className="group flex gap-4 border-border p-7 not-last:border-b sm:odd:border-r lg:border-b-0 lg:not-last:border-r"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-soft-orange text-primary-deep transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <item.icon className="size-6" />
                </span>
                <div>
                  <h2 className="font-display text-base font-bold tracking-normal text-foreground">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
