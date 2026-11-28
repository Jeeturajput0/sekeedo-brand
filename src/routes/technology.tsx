import { images } from "@/data/images";
import { createFileRoute } from "@tanstack/react-router";

const toe = images.techToe;
import { CertificateCards } from "@/components/home/Certifications";
import { InsideShoe } from "@/components/home/InsideShoe";
import { techFeatures } from "@/components/home/Technology";
import { CtaBanner } from "@/components/site/CtaBanner";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SampleNote, SectionHeading } from "@/components/site/SectionHeading";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/technology")({
  head: () => ({
    meta: pageMeta(
      "Technology & Safety",
      "How SKEEDO safety footwear is constructed: toe protection, uppers, sole technology, materials and model-specific documentation.",
    ),
  }),
  component: TechnologyPage,
});

const materials = [
  {
    part: "Uppers",
    options: "Full-grain leather, buff leather, nubuck, suede, moulded PVC",
    note: "Chosen for abrasion, flexibility or waterproofing.",
  },
  {
    part: "Toe caps",
    options: "Steel, non-metallic composite",
    note: "Composite is used on selected models only.",
  },
  {
    part: "Midsoles and outsoles",
    options: "Dual-density PU, rubber, PVC",
    note: "Matched to surface, temperature and wear.",
  },
  {
    part: "Linings and insoles",
    options: "Textile linings, cushioned removable insoles",
    note: "Fitted on selected styles.",
  },
];

const safety = [
  {
    title: "Impact protection",
    text: "A toe cap helps shield the forefoot from falling and rolling objects.",
  },
  {
    title: "Slip resistance",
    text: "Tread design and sole compound work together to improve grip.",
  },
  {
    title: "Ankle support",
    text: "High-ankle models add coverage and stability on uneven ground.",
  },
  {
    title: "Special properties",
    text: "Some models are built for wet, oily or electrical work areas. These properties are always model-specific.",
  },
];

function TechnologyPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology & safety"
        title="What goes into a SKEEDO safety shoe."
        description="Construction, materials and protective features explained plainly, with documentation listed model by model."
        image={toe}
      />

      <InsideShoe />

      <section className="section-y">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow="Product technology" title="Five areas we pay attention to." />
          </Reveal>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {techFeatures.map((f, i) => (
              <li key={f.title}>
                <Reveal
                  delay={0.06 * i}
                  className="h-full rounded-2xl border border-border bg-card p-6 shadow-card"
                >
                  <f.icon className="size-8 text-primary" />
                  <h3 className="mt-5 text-lg font-bold tracking-normal">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y bg-surface">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Material details"
              title="Materials across the range."
              description="Not every material appears on every model. Each product page lists what that model uses."
            />
          </Reveal>
          <Reveal
            delay={0.1}
            className="mt-5 overflow-hidden rounded-3xl border border-border bg-card"
          >
            <dl>
              {materials.map((m) => (
                <div
                  key={m.part}
                  className="grid gap-2 border-border px-6 py-6 not-last:border-b md:grid-cols-[14rem_1fr_1fr] md:gap-4"
                >
                  <dt className="font-display text-lg font-bold">{m.part}</dt>
                  <dd className="text-foreground">{m.options}</dd>
                  <dd className="text-sm text-muted-foreground">{m.note}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-charcoal text-on-dark">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              tone="dark"
              eyebrow="Safety features"
              title="Protection, explained by purpose."
            />
          </Reveal>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {safety.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={0.06 * i} className="h-full rounded-2xl border border-line-dark p-7">
                  <span className="font-display text-sm font-bold text-primary-glow">0{i + 1}</span>
                  <h3 className="mt-4 text-xl font-bold tracking-normal">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-on-dark-muted">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionHeading eyebrow="Verified certifications" title="Documents by model." />
            </Reveal>
            <SampleNote>Placeholders shown until verified documents are added</SampleNote>
          </div>
          <div className="mt-6">
            <CertificateCards />
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
