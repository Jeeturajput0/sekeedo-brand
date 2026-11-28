import { images } from "@/data/images";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, HardHat, Headset } from "lucide-react";

const detail = images.aboutDetail;
const worker = images.aboutWorker;
import { Reveal, RevealImage } from "@/components/site/Reveal";
import { Eyebrow } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";

export const brandValues = [
  {
    icon: HardHat,
    title: "Workplace Safety",
    text: "Protection comes first in every style we develop.",
  },
  {
    icon: BadgeCheck,
    title: "Reliable Quality",
    text: "Consistent materials and careful construction.",
  },
  { icon: Headset, title: "Business Support", text: "Responsive help for buyers and partners." },
];

export function About() {
  return (
    <section className="section-y bg-background">
      <div className="container-page grid items-center gap-7 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className="relative pb-6 pr-10 sm:pr-20">
          <RevealImage className="overflow-hidden rounded-3xl">
            <img
              src={worker}
              alt="Technician in workwear and safety boots on a plant walkway"
              loading="lazy"
              width={800}
              height={1200}
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </RevealImage>
          <RevealImage
            delay={0.2}
            className="absolute bottom-0 right-0 w-1/2 overflow-hidden rounded-2xl border-8 border-background shadow-lift"
          >
            <img
              src={detail}
              alt="Black leather safety boots on a steel floor"
              loading="lazy"
              width={1024}
              height={1024}
              className="aspect-square w-full object-cover"
            />
          </RevealImage>
          <div className="absolute left-0 top-8 -translate-x-3 rounded-r-2xl bg-primary px-5 py-4 text-primary-foreground shadow-brand sm:-translate-x-6">
            <p className="font-display text-sm font-bold uppercase tracking-[0.16em]">
              B2B &amp; Bulk Supply
            </p>
          </div>
        </div>

        <div>
          <Reveal>
            <Eyebrow>About SKEEDO</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold leading-[1.1] sm:text-4xl lg:text-5xl">
              Built for People Who Build the World.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              SKEEDO is an industrial safety footwear brand with its own range of safety shoes and
              boots. We supply factories, industrial organisations, bulk buyers, dealers and
              distributors.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Every style starts with the job it has to do: the floor underfoot, the hazards nearby
              and the hours worn. That focus shapes how we design, specify and support our products.
            </p>
          </Reveal>
          <ul className="mt-9 grid gap-4 sm:grid-cols-3">
            {brandValues.map((v, i) => (
              <li key={v.title}>
                <Reveal
                  delay={0.08 * i}
                  className="h-full rounded-2xl border border-border bg-surface p-5"
                >
                  <v.icon className="size-7 text-primary" />
                  <h3 className="mt-4 text-base font-bold tracking-normal">{v.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal delay={0.2} className="mt-9">
            <Button asChild variant="dark" size="pill">
              <Link to="/about">
                Discover Our Story
                <ArrowRight />
              </Link>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
