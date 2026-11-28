import { images } from "@/data/images";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

const cta = images.cta;
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";

/** Section 18: final business enquiry call to action. Reused at the foot of inner pages. */
export function CtaBanner() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-on-dark">
      <img
        src={cta}
        alt=""
        loading="lazy"
        width={1536}
        height={1024}
        className="absolute inset-0 -z-20 size-full object-cover opacity-55"
      />
      <div
        className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/80 to-ink/20"
        aria-hidden="true"
      />
      <div className="container-page py-12 lg:py-16">
        <Reveal className="max-w-2xl">
          <Eyebrow tone="dark">Business enquiries</Eyebrow>
          <h2 className="mt-5 text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
            Let's Build Safer Workplaces <span className="text-brand-gradient">Together.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-on-dark-muted">
            Connect with SKEEDO for industrial safety footwear, bulk requirements and distributor
            opportunities.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button asChild variant="brand" size="xl">
              <Link to="/contact" search={{ type: "bulk" }}>
                Request a Bulk Quote
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="onDark" size="xl">
              <Link to="/distributor">Become a Distributor</Link>
            </Button>
            <Button
              asChild
              variant="link"
              size="xl"
              className="px-2 text-on-dark hover:text-primary-glow"
            >
              <Link to="/contact">Contact Our Team</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
