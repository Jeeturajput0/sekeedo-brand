import { images } from "@/data/images";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Feather, Hammer, Layers, Shield, Waves } from "lucide-react";

const sole = images.techSole;
const toe = images.techToe;
import { Reveal, RevealImage } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";

export const techFeatures = [
  {
    icon: Hammer,
    title: "Durable Construction",
    text: "Reinforced seams and bonded soles for daily industrial use.",
  },
  {
    icon: Shield,
    title: "Protective Design",
    text: "Toe protection and coverage chosen for each model's purpose.",
  },
  {
    icon: Waves,
    title: "Sole Technology",
    text: "Tread patterns and compounds matched to the working surface.",
  },
  {
    icon: Feather,
    title: "Comfort Features",
    text: "Cushioned insoles and padded collars on selected styles.",
  },
  {
    icon: Layers,
    title: "Material Selection",
    text: "Leathers and moulded materials picked for the environment.",
  },
];

export function Technology() {
  return (
    <section className="section-y bg-ink text-on-dark">
      <div className="container-page grid items-center gap-7 lg:grid-cols-2 lg:gap-10">
        <div>
          <Reveal>
            <SectionHeading
              tone="dark"
              eyebrow="Product quality & technology"
              title="Engineered detail you can see up close."
              description="Good safety footwear is decided in the details: the stitch, the bond, the tread. These are the areas we pay attention to."
            />
          </Reveal>
          <ul className="mt-5 divide-y divide-line-dark border-y border-line-dark">
            {techFeatures.map((f, i) => (
              <li key={f.title}>
                <Reveal delay={0.05 * i} className="group flex items-start gap-5 py-2.5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line-dark text-primary-glow transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    <f.icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold tracking-normal">{f.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-on-dark-muted">{f.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal className="mt-9 flex flex-wrap items-center gap-5">
            <Button asChild variant="brand" size="pill">
              <Link to="/technology">
                Explore Technology
                <ArrowRight />
              </Link>
            </Button>
            <p className="text-sm text-on-dark-muted">Features apply to selected models.</p>
          </Reveal>
        </div>

        <div className="relative pb-8 pl-8 sm:pl-16">
          <RevealImage className="overflow-hidden rounded-3xl">
            <img
              src={toe}
              alt="Close-up of reinforced stitching on a leather safety boot toe"
              loading="lazy"
              width={1200}
              height={800}
              className="aspect-[4/5] w-full object-cover"
            />
          </RevealImage>
          <RevealImage
            delay={0.2}
            className="absolute bottom-0 left-0 w-3/5 overflow-hidden rounded-2xl border-4 border-ink shadow-lift"
          >
            <img
              src={sole}
              alt="Close-up of a deep-lug safety boot outsole"
              loading="lazy"
              width={1200}
              height={800}
              className="aspect-[4/3] w-full object-cover"
            />
          </RevealImage>
        </div>
      </div>
    </section>
  );
}
