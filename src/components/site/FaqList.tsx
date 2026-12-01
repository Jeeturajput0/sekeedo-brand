"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Faq } from "@/data/content";

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <Accordion type="single" collapsible className="space-y-3">
      {items.map((f) => (
        <AccordionItem
          key={f.q}
          value={f.q}
          className="rounded-2xl border border-border bg-card px-6 transition-colors data-[state=open]:border-primary/50 data-[state=open]:shadow-card"
        >
          <AccordionTrigger className="py-2.5 font-display text-base font-bold hover:no-underline sm:text-lg [&>svg]:size-5 [&>svg]:text-primary">
            {f.q}
          </AccordionTrigger>
          <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
            {f.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
