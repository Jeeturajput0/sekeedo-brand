import { images } from "@/data/images";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Eye, Target } from "lucide-react";

const detail = images.aboutDetail;
const worker = images.aboutWorker;
const inspection = images.inspection;
const line = images.factoryLine;
import { brandValues } from "@/components/home/About";
import { approachSteps } from "@/components/home/Approach";
import { productionSteps } from "@/components/home/Manufacturing";
import { CtaBanner } from "@/components/site/CtaBanner";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, RevealImage } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/lib/seo";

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
        eyebrow="About SKEEDO"
        title="Built for people who build the world."
        description="An industrial safety footwear brand with its own product range, serving businesses that take workplace protection seriously."
        image={line}
      />

      <section className="section-y">
        <div className="container-page grid items-center gap-7 lg:grid-cols-2 lg:gap-10">
          <Reveal>
            <SectionHeading
              eyebrow="Company introduction"
              title="A brand with one focus: industrial safety footwear."
              description="SKEEDO designs and supplies safety shoes and boots under its own name. We work with factories, industrial organisations, bulk buyers, dealers and distributors."
            />
            <p className="mt-5 leading-relaxed text-muted-foreground">
              We are not a general footwear retailer and we do not sell to consumers online. Our
              catalogue, our quotations and our support are all organised around business buyers.
            </p>
            <Button asChild variant="dark" size="pill" className="mt-4">
              <Link to="/products">
                View Our Products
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
            <SectionHeading eyebrow="Our story" title="Started with a simple observation." />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                People in industry spend most of their working lives on their feet, often in
                footwear chosen on price alone. SKEEDO began with the view that safety footwear
                deserves the same care as any other piece of industrial equipment.
              </p>
              <p>
                That view still guides the range: styles are added because a role needs them, and
                each one is specified for the conditions it will meet.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-charcoal text-on-dark">
        <div className="container-page grid gap-5 md:grid-cols-2">
          {[
            {
              icon: Target,
              title: "Our mission",
              text: "To supply dependable safety footwear that helps businesses protect their people through every working day.",
            },
            {
              icon: Eye,
              title: "Our vision",
              text: "To be a trusted industrial safety footwear brand for buyers and distributors who value consistency and support.",
            },
          ].map((m, i) => (
            <Reveal
              key={m.title}
              delay={0.1 * i}
              className="rounded-3xl border border-line-dark bg-on-dark/[0.03] p-9 lg:p-12"
            >
              <m.icon className="size-10 text-primary-glow" />
              <h2 className="mt-6 text-3xl font-extrabold">{m.title}</h2>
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
              eyebrow="Brand values"
              title="What we hold ourselves to."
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

      <section className="section-y bg-surface">
        <div className="container-page grid items-center gap-7 lg:grid-cols-2 lg:gap-10">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Manufacturing presentation"
                title="How a pair comes together."
                description="Safety footwear passes through several stages before it is ready for the workplace."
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
            <SectionHeading eyebrow="Quality approach" title="Four steps behind every style." />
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

      <CtaBanner />
    </>
  );
}
