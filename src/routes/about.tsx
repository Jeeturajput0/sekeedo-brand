import { images } from "@/data/images";
import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  Check,
  ClipboardList,
  Eye,
  FileText,
  Handshake,
  Headset,
  ListChecks,
  PackageCheck,
  Sparkles,
  Target,
  type LucideIcon,
} from "lucide-react";

import { brandValues } from "@/components/home/About";
import { approachSteps } from "@/components/home/Approach";
import { productionSteps } from "@/components/home/Manufacturing";
import { CtaBanner } from "@/components/site/CtaBanner";
import { FaqList } from "@/components/site/FaqList";
import { PageHero } from "@/components/site/PageHero";
import { CountUp, Reveal, RevealImage } from "@/components/site/Reveal";
import { Eyebrow, SampleNote, SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import {
  aboutContentIsSample,
  aboutCopy,
  aboutExplore,
  aboutFaqs,
  aboutJourney,
  aboutProcess,
  aboutPromises,
  type AboutIcon,
} from "@/data/about";
import { site, stats, statsVerified } from "@/data/site";
import { pageMeta } from "@/lib/seo";

const detail = images.aboutDetail;
const worker = images.aboutWorker;
const inspection = images.inspection;
const line = images.factoryLine;

const aboutIcons: Record<AboutIcon, LucideIcon> = {
  sparkles: Sparkles,
  package: PackageCheck,
  building: Building2,
  handshake: Handshake,
  clipboard: ClipboardList,
  list: ListChecks,
  file: FileText,
  headset: Headset,
};

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: pageMeta(
      "About Us",
      "SKEEDO is an industrial safety footwear brand for businesses, bulk buyers and distributors. Read our story, mission and approach to quality.",
    ),
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={aboutCopy.hero.eyebrow}
        title={aboutCopy.hero.title}
        description={aboutCopy.hero.description}
        image={line}
      />

      <section className="section-y">
        <div className="container-page grid items-center gap-7 lg:grid-cols-2 lg:gap-10">
          <Reveal>
            <SectionHeading
              eyebrow={aboutCopy.intro.eyebrow}
              title={aboutCopy.intro.title}
              description={aboutCopy.intro.description}
            />
            <p className="mt-5 leading-relaxed text-muted-foreground">{aboutCopy.intro.body}</p>
            <Button asChild variant="dark" size="pill" className="mt-4">
              <Link to="/products">
                {aboutCopy.intro.cta}
                <ArrowRight />
              </Link>
            </Button>
          </Reveal>
          <RevealImage className="overflow-hidden rounded-3xl">
            <img
              src={worker}
              alt="Technician in workwear and safety boots"
              loading="lazy"
              width={800}
              height={1200}
              className="aspect-[4/3] w-full object-cover object-top"
            />
          </RevealImage>
        </div>
      </section>

      <section className="section-y bg-surface">
        <div className="container-page grid gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <RevealImage className="overflow-hidden rounded-3xl">
            <img
              src={detail}
              alt="Leather safety boots on a steel floor"
              loading="lazy"
              width={1024}
              height={1024}
              className="aspect-square w-full object-cover"
            />
          </RevealImage>
          <Reveal className="self-center">
            <SectionHeading eyebrow={aboutCopy.story.eyebrow} title={aboutCopy.story.title} />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
              {aboutCopy.story.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-charcoal text-on-dark">
        <div className="container-page grid gap-5 md:grid-cols-2">
          {[
            { icon: Target, ...aboutCopy.purpose.mission },
            { icon: Eye, ...aboutCopy.purpose.vision },
          ].map((m, i) => (
            <Reveal
              key={m.eyebrow}
              delay={0.1 * i}
              className="rounded-3xl border border-line-dark bg-on-dark/[0.03] p-9 lg:p-12"
            >
              <m.icon className="size-10 text-primary-glow" />
              <h2 className="mt-6 text-3xl font-extrabold">{m.eyebrow}</h2>
              <p className="mt-4 text-lg leading-relaxed text-on-dark-muted">{m.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow={aboutCopy.values.eyebrow}
              title={aboutCopy.values.title}
            />
          </Reveal>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {brandValues.map((v, i) => (
              <li key={v.title}>
                <Reveal
                  delay={0.08 * i}
                  className="h-full rounded-3xl border border-border bg-card p-8 shadow-card"
                >
                  <span className="grid size-14 place-items-center rounded-2xl bg-soft-orange text-primary-deep">
                    <v.icon className="size-7" />
                  </span>
                  <h3 className="mt-6 text-2xl font-bold">{v.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{v.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* NEW: illustrative brand journey */}
      <section className="section-y bg-surface">
        <div className="container-page">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow={aboutCopy.journey.eyebrow}
                title={aboutCopy.journey.title}
                description={aboutCopy.journey.description}
              />
            </Reveal>
            {aboutContentIsSample ? (
              <Reveal delay={0.1}>
                <SampleNote>{aboutCopy.journey.sampleNote}</SampleNote>
              </Reveal>
            ) : null}
          </div>
          <ol className="relative mt-8 grid gap-5 md:grid-cols-4">
            <span
              className="absolute left-5 right-5 top-5 hidden h-px bg-border md:block"
              aria-hidden="true"
            />
            {aboutJourney.map((m, i) => {
              const Icon = aboutIcons[m.icon];
              return (
                <li key={m.title}>
                  <Reveal delay={0.07 * i}>
                    <span className="relative z-10 grid size-10 place-items-center rounded-full border border-primary/30 bg-background text-primary-deep shadow-card">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div className="mt-5 h-full rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                      <span className="text-xs font-bold uppercase tracking-[0.16em] text-primary-deep">
                        {m.stage}
                      </span>
                      <h3 className="mt-3 text-lg font-bold tracking-normal">{m.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.text}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* NEW: numbers band with animated counters */}
      <section className="relative isolate overflow-hidden bg-charcoal text-on-dark">
        <div className="grid-lines absolute inset-0 -z-10 opacity-50" aria-hidden="true" />
        <div className="container-page section-y">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionHeading
                tone="dark"
                eyebrow={aboutCopy.numbers.eyebrow}
                title={aboutCopy.numbers.title}
                description={aboutCopy.numbers.description}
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
                <div className="h-full rounded-2xl border border-line-dark bg-on-dark/[0.03] p-7 transition-colors duration-300 hover:border-primary/60 hover:bg-on-dark/[0.06]">
                  <dd className="font-display text-5xl font-extrabold leading-none tracking-tight text-on-dark lg:text-6xl">
                    <CountUp value={s.value} />
                    <span className="text-primary">{s.suffix}</span>
                  </dd>
                  <dt className="mt-4 border-t border-line-dark pt-4">
                    <span className="block font-display text-base font-bold text-on-dark">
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

      <section className="section-y bg-surface">
        <div className="container-page grid items-center gap-7 lg:grid-cols-2 lg:gap-10">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow={aboutCopy.manufacturing.eyebrow}
                title={aboutCopy.manufacturing.title}
                description={aboutCopy.manufacturing.description}
              />
            </Reveal>
            <ol className="mt-4 space-y-4">
              {productionSteps.map((s, i) => (
                <li key={s.title}>
                  <Reveal
                    delay={0.07 * i}
                    className="flex gap-5 rounded-2xl border border-border bg-card p-6"
                  >
                    <span className="font-display text-2xl font-extrabold text-primary">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold tracking-normal">{s.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
          <RevealImage className="overflow-hidden rounded-3xl">
            <img
              src={inspection}
              alt="Inspector checking a safety boot"
              loading="lazy"
              width={1200}
              height={800}
              className="aspect-[4/5] w-full object-cover"
            />
          </RevealImage>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow={aboutCopy.quality.eyebrow} title={aboutCopy.quality.title} />
          </Reveal>
          <ol className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {approachSteps.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={0.07 * i} className="h-full border-t-2 border-primary pt-6">
                  <span className="font-display text-sm font-bold text-primary-deep">
                    Step {i + 1}
                  </span>
                  <h3 className="mt-3 text-xl font-bold tracking-normal">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* NEW: how we work with business buyers */}
      <section className="section-y bg-surface">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={aboutCopy.process.eyebrow}
              title={aboutCopy.process.title}
              description={aboutCopy.process.description}
            />
          </Reveal>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {aboutProcess.map((s, i) => {
              const Icon = aboutIcons[s.icon];
              return (
                <li key={s.title}>
                  <Reveal
                    delay={0.07 * i}
                    className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                  >
                    <span
                      className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100"
                      aria-hidden="true"
                    />
                    <span className="grid size-12 place-items-center rounded-2xl bg-soft-orange text-primary-deep">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="mt-5 block font-display text-sm font-bold uppercase tracking-[0.16em] text-primary-deep">
                      Step 0{i + 1}
                    </span>
                    <h3 className="mt-2 text-lg font-bold tracking-normal">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* NEW: commitment band built on the official brand line */}
      <section className="relative isolate overflow-hidden bg-charcoal text-on-dark">
        <div className="grid-lines absolute inset-0 -z-10 opacity-40" aria-hidden="true" />
        <div className="container-page section-y">
          <Reveal className="mx-auto max-w-4xl text-center">
            <Eyebrow tone="dark">{aboutCopy.commitment.eyebrow}</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.15] sm:text-4xl lg:text-5xl">
              {aboutCopy.commitment.title}
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-on-dark-muted">
              <span className="font-semibold text-brand-gradient">{site.slogan}</span>
            </p>
          </Reveal>
          <ul className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-3">
            {aboutPromises.map((p, i) => (
              <li key={p.title}>
                <Reveal
                  delay={0.08 * i}
                  className="h-full rounded-2xl border border-line-dark bg-on-dark/[0.04] p-6"
                >
                  <Check className="size-6 text-primary-glow" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-on-dark-muted">{p.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* NEW: visual shortcuts to the rest of the site */}
      <section className="section-y">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={aboutCopy.explore.eyebrow}
              title={aboutCopy.explore.title}
              description={aboutCopy.explore.description}
            />
          </Reveal>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {aboutExplore.map((item, i) => (
              <Reveal key={item.title} delay={0.07 * i}>
                <Link
                  to={item.to}
                  className="group relative block h-72 overflow-hidden rounded-3xl bg-charcoal shadow-card"
                >
                  <img
                    src={item.image}
                    alt=""
                    loading="lazy"
                    width={800}
                    height={600}
                    className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span
                    className="absolute inset-0 bg-linear-to-t from-ink via-ink/45 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute inset-x-0 bottom-0 block p-6 text-on-dark">
                    <span className="block font-display text-xl font-extrabold">{item.title}</span>
                    <span className="mt-1 block text-sm text-on-dark-muted">{item.text}</span>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary-glow">
                      Explore
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* NEW: short FAQ with a route to the full list */}
      <section className="section-y bg-surface">
        <div className="container-page grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
          <Reveal>
            <SectionHeading
              eyebrow={aboutCopy.faq.eyebrow}
              title={aboutCopy.faq.title}
              description={aboutCopy.faq.description}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <FaqList items={aboutFaqs} />
            <Button asChild variant="link" className="mt-4 px-0">
              <Link to="/faq">
                {aboutCopy.faq.link}
                <ArrowRight />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
