"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { FaqList } from "@/components/site/FaqList";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { faqs } from "@/data/content";

export function FaqSection() {
  return (
    <section className="section-y bg-surface">
      <div className="container-page grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="Frequently asked questions"
            title="Answers for buyers and partners."
            description="The questions we hear most from procurement teams, safety officers and distributors."
          />
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <Button asChild variant="brand" size="pill">
              <Link href="/contact">
                Contact Our Team
                <ArrowRight />
              </Link>
            </Button>
            <Link
              href="/faq"
              className="text-sm font-semibold text-foreground underline-offset-4 hover:text-primary-deep hover:underline"
            >
              See all FAQs
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <FaqList items={faqs.slice(0, 6)} />
        </Reveal>
      </div>
    </section>
  );
}
