"use client";

import { CountUp, Reveal } from "@/components/site/Reveal";
import { SampleNote, SectionHeading } from "@/components/site/SectionHeading";
import { stats, statsVerified } from "@/data/site";

export function Stats() {
  return (
    <section className="relative isolate overflow-hidden bg-charcoal text-on-dark">
      <div className="grid-lines absolute inset-0 -z-10 opacity-50" aria-hidden="true" />
      <div className="container-page section-y">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              tone="dark"
              eyebrow="Our journey in numbers"
              title="Steady growth, measured in pairs and partnerships."
            />
          </Reveal>
          {statsVerified ? null : (
            <Reveal delay={0.1}>
              <SampleNote tone="dark">Sample figures, pending verified company data</SampleNote>
            </Reveal>
          )}
        </div>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={0.08 * i}>
              <div className="group h-full rounded-2xl border border-line-dark bg-on-dark/[0.03] p-8 transition-colors duration-300 hover:border-primary/60 hover:bg-on-dark/[0.06]">
                <dd className="font-display text-6xl font-extrabold leading-none tracking-tight text-on-dark lg:text-7xl">
                  <CountUp value={s.value} />
                  <span className="text-primary">{s.suffix}</span>
                </dd>
                <dt className="mt-3 border-t border-line-dark pt-5">
                  <span className="block font-display text-lg font-bold text-on-dark">
                    {s.label}
                  </span>
                  <span className="mt-1 block text-sm text-on-dark-muted">{s.note}</span>
                </dt>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
