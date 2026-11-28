import { images } from "@/data/images";
import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Headset, Layers, MapPinned, PackageCheck, TrendingUp } from "lucide-react";

const hero = images.industry.warehouse;
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/distributor")({
  head: () => ({
    meta: pageMeta(
      "Become a Distributor",
      "Partner with SKEEDO as a dealer or distributor of industrial safety footwear. See the benefits, the process and send a partnership enquiry.",
    ),
  }),
  component: DistributorPage,
});

const benefits = [
  {
    icon: Layers,
    title: "A complete range",
    text: "Shoes, boots and specialised styles to cover your customers' roles.",
  },
  {
    icon: BookOpen,
    title: "Product information",
    text: "Specifications and catalogue material to support your sales conversations.",
  },
  {
    icon: Headset,
    title: "Responsive support",
    text: "A direct line for questions on models, sizing and availability.",
  },
  {
    icon: PackageCheck,
    title: "Bulk order handling",
    text: "Help preparing quotations for larger customer requirements.",
  },
  {
    icon: MapPinned,
    title: "Regional focus",
    text: "We discuss territory with each partner to avoid overlap where possible.",
  },
  {
    icon: TrendingUp,
    title: "Long-term outlook",
    text: "We look for partners who want to grow with the brand over years.",
  },
];

const steps = [
  {
    title: "Send your enquiry",
    text: "Tell us about your business, region and current product lines.",
  },
  {
    title: "Introductory discussion",
    text: "We talk through your market and how the range could fit.",
  },
  {
    title: "Terms and onboarding",
    text: "Commercial terms are agreed and product information is shared.",
  },
  { title: "Start supplying", text: "You begin taking SKEEDO footwear to your customers." },
];

function DistributorPage() {
  return (
    <>
      <PageHero
        eyebrow="Distributor partnerships"
        title="Bring SKEEDO to your market."
        description="We work with dealers and distributors who supply industrial buyers. If that is your business, we would like to hear from you."
        image={hero}
      >
        <Button asChild variant="brand" size="xl">
          <a href="#apply">Start a Partnership Enquiry</a>
        </Button>
      </PageHero>

      <section className="section-y">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Distributor benefits"
              title="What partners can expect."
              description="A straightforward partnership built around a focused product range and practical support."
            />
          </Reveal>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <li key={b.title}>
                <Reveal
                  delay={0.05 * i}
                  className="group h-full rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <span className="grid size-12 place-items-center rounded-xl bg-soft-orange text-primary-deep transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <b.icon className="size-6" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold tracking-normal">{b.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{b.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y bg-charcoal text-on-dark">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              tone="dark"
              eyebrow="Partnership process"
              title="Four steps from enquiry to supply."
            />
          </Reveal>
          <ol className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={0.07 * i} className="h-full border-t-2 border-primary pt-6">
                  <span className="font-display text-5xl font-extrabold text-on-dark/25">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-xl font-bold tracking-normal">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-on-dark-muted">{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="apply" className="section-y bg-surface">
        <div className="container-page grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
          <Reveal>
            <SectionHeading
              eyebrow="Distributor enquiry"
              title="Tell us about your business."
              description="Include the regions you cover, the industries you supply and your current product lines. Our partnerships team will respond."
            />
          </Reveal>
          <Reveal
            delay={0.1}
            className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-9"
          >
            <EnquiryForm
              lockType
              defaultType="distributor"
              submitLabel="Submit Distributor Enquiry"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
