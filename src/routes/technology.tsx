import { images } from "@/data/images";
import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  Feather,
  Hammer,
  Layers,
  Mountain,
  Package,
  Shield,
  Waves,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { CertificateCards } from "@/components/home/Certifications";
import { InsideShoe } from "@/components/home/InsideShoe";
import { CtaBanner } from "@/components/site/CtaBanner";
import { ExploreGrid } from "@/components/site/ExploreGrid";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SampleNote, SectionHeading } from "@/components/site/SectionHeading";
import {
  hazardGuides,
  techFeatureCards,
  technologyContentIsSample,
  technologyCopy,
  technologyExplore,
  technologyLayers,
  technologyMaterials,
  technologyProfiles,
  technologySafety,
  type HazardIcon,
  type TechIcon,
} from "@/data/technology";
import { pageMeta } from "@/lib/seo";

const toe = images.techToe;

const techIcons: Record<TechIcon, LucideIcon> = {
  hammer: Hammer,
  shield: Shield,
  waves: Waves,
  feather: Feather,
  layers: Layers,
};

const hazardIcons: Record<HazardIcon, LucideIcon> = {
  package: Package,
  waves: Waves,
  mountain: Mountain,
  zap: Zap,
};

export const Route = createFileRoute("/technology")({
  head: () => ({
    meta: pageMeta(
      "Technology & Safety",
      "How SKEEDO safety footwear is constructed: toe protection, uppers, sole technology, materials and model-specific documentation.",
    ),
  }),
  component: TechnologyPage,
});

function TechnologyPage() {
  return (
    <>
      <PageHero
        eyebrow={technologyCopy.hero.eyebrow}
        title={technologyCopy.hero.title}
        description={technologyCopy.hero.description}
        image={toe}
      />

      <InsideShoe />

      <section className="section-y">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={technologyCopy.features.eyebrow}
              title={technologyCopy.features.title}
              description={technologyCopy.features.description}
            />
          </Reveal>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {techFeatureCards.map((f, i) => {
              const Icon = techIcons[f.icon];
              return (
                <li key={f.title}>
                  <Reveal
                    delay={0.06 * i}
                    className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                  >
                    <span
                      className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100"
                      aria-hidden="true"
                    />
                    <span className="grid size-12 place-items-center rounded-2xl bg-soft-orange text-primary-deep">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="mt-5 block font-display text-xs font-bold uppercase tracking-[0.16em] text-primary-deep">
                      Feature 0{i + 1}
                    </span>
                    <h3 className="mt-2 text-lg font-bold tracking-normal">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Construction layers, shown with the illustrative transparent artwork */}
      <section className="relative isolate overflow-hidden bg-ink text-on-dark">
        <div className="grid-lines absolute inset-0 -z-10 opacity-50" aria-hidden="true" />
        <div className="container-page section-y">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionHeading
                tone="dark"
                eyebrow={technologyCopy.layers.eyebrow}
                title={technologyCopy.layers.title}
                description={technologyCopy.layers.description}
              />
            </Reveal>
            {technologyContentIsSample ? (
              <Reveal delay={0.1}>
                <SampleNote tone="dark">{technologyCopy.layers.note}</SampleNote>
              </Reveal>
            ) : null}
          </div>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {technologyLayers.map((layer, i) => (
              <li key={layer.id}>
                <Reveal
                  delay={0.07 * i}
                  className="group h-full rounded-2xl border border-line-dark bg-on-dark/[0.04] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:bg-on-dark/[0.07]"
                >
                  <div className="grid h-32 place-items-center overflow-hidden rounded-xl bg-charcoal-soft">
                    <img
                      src={layer.image}
                      alt=""
                      loading="lazy"
                      width={400}
                      height={200}
                      className="max-h-full w-full object-contain p-2 opacity-90 transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <span className="mt-4 block font-display text-xs font-bold uppercase tracking-[0.16em] text-primary-glow">
                    Layer {layer.order}
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold">{layer.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-on-dark-muted">
                    {layer.description}
                  </p>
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
              eyebrow={technologyCopy.materials.eyebrow}
              title={technologyCopy.materials.title}
              description={technologyCopy.materials.description}
            />
          </Reveal>
          <Reveal
            delay={0.1}
            className="mt-5 overflow-hidden rounded-3xl border border-border bg-card"
          >
            <dl>
              {technologyMaterials.map((m) => (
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

      {/* Hazard-to-feature guide turns technical detail into a buying decision */}
      <section className="section-y">
        <div className="container-page grid gap-7 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow={technologyCopy.hazards.eyebrow}
                title={technologyCopy.hazards.title}
                description={technologyCopy.hazards.description}
              />
            </Reveal>
            {technologyContentIsSample ? (
              <Reveal delay={0.1} className="mt-5">
                <SampleNote>{technologyCopy.hazards.note}</SampleNote>
              </Reveal>
            ) : null}
          </div>
          <ul className="space-y-3">
            {hazardGuides.map((g, i) => {
              const Icon = hazardIcons[g.icon];
              return (
                <li key={g.hazard}>
                  <Reveal
                    delay={0.07 * i}
                    className="grid gap-2 rounded-2xl border border-border bg-card p-5 shadow-card sm:grid-cols-[1fr_auto_1fr] sm:items-center"
                  >
                    <div className="flex items-start gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-surface text-primary-deep">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
                          Workplace risk
                        </span>
                        <h3 className="mt-1 font-display text-base font-bold">{g.hazard}</h3>
                      </div>
                    </div>
                    <ArrowRight
                      className="hidden size-5 rotate-90 text-primary sm:block sm:rotate-0"
                      aria-hidden="true"
                    />
                    <div className="rounded-xl border border-primary/25 bg-soft-orange p-4">
                      <span className="text-xs font-bold uppercase tracking-[0.14em] text-primary-deep">
                        Feature to look for
                      </span>
                      <h3 className="mt-1 font-display text-base font-bold text-foreground">
                        {g.feature}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{g.text}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section-y bg-charcoal text-on-dark">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              tone="dark"
              eyebrow={technologyCopy.safety.eyebrow}
              title={technologyCopy.safety.title}
              description={technologyCopy.safety.description}
            />
          </Reveal>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {technologySafety.map((s, i) => (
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

      {/* Style profiles link the technology back to catalogue categories */}
      <section className="section-y">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={technologyCopy.profiles.eyebrow}
              title={technologyCopy.profiles.title}
              description={technologyCopy.profiles.description}
            />
          </Reveal>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {technologyProfiles.map((p, i) => (
              <Reveal key={p.title} delay={0.07 * i}>
                <article className="group h-full overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={p.image}
                      alt=""
                      loading="lazy"
                      width={800}
                      height={600}
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span
                      className="absolute inset-0 bg-linear-to-t from-ink/80 to-transparent"
                      aria-hidden="true"
                    />
                    <h3 className="absolute bottom-4 left-5 font-display text-xl font-extrabold text-on-dark">
                      {p.title}
                    </h3>
                  </div>
                  <div className="p-6">
                    <p className="text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                    <ul className="mt-4 space-y-2">
                      {p.points.map((point) => (
                        <li key={point} className="flex items-start gap-2 text-sm">
                          <Check
                            className="mt-0.5 size-4 shrink-0 text-primary-deep"
                            aria-hidden="true"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/products"
                      search={{ category: p.category }}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary-deep transition-all hover:gap-3"
                    >
                      View matching styles
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow={technologyCopy.documents.eyebrow}
                title={technologyCopy.documents.title}
              />
            </Reveal>
            <SampleNote>{technologyCopy.documents.sampleNote}</SampleNote>
          </div>
          <div className="mt-6">
            <CertificateCards />
          </div>
        </div>
      </section>

      <ExploreGrid
        eyebrow={technologyCopy.explore.eyebrow}
        title={technologyCopy.explore.title}
        description={technologyCopy.explore.description}
        items={technologyExplore}
      />

      <CtaBanner />
    </>
  );
}
