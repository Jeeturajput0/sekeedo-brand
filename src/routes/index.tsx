import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/home/About";
import { Approach } from "@/components/home/Approach";
import { BlogSection } from "@/components/home/BlogSection";
import { Categories } from "@/components/home/Categories";
import { Certifications } from "@/components/home/Certifications";
import { Difference } from "@/components/home/Difference";
import { FaqSection } from "@/components/home/FaqSection";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Hero } from "@/components/home/Hero";
import { ShoeImpactExperience } from "@/components/home/ShoeImpactExperience";
import { OutsoleProtection } from "@/components/home/OutsoleProtection";
import { Industries } from "@/components/home/Industries";
import { InsideShoe } from "@/components/home/InsideShoe";
import { Manufacturing } from "@/components/home/Manufacturing";
import { Stats } from "@/components/home/Stats";
import { Technology } from "@/components/home/Technology";
import { Testimonials } from "@/components/home/Testimonials";
import { Trust } from "@/components/home/Trust";
import { WhyChoose } from "@/components/home/WhyChoose";
import { CtaBanner } from "@/components/site/CtaBanner";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SKEEDO | Industrial Safety Footwear for Business" },
      {
        name: "description",
        content:
          "SKEEDO industrial safety shoes and boots for factories, bulk buyers and distributors. Explore the range and request a bulk quotation.",
      },
      { property: "og:title", content: "SKEEDO | Industrial Safety Footwear for Business" },
      {
        property: "og:description",
        content: "Industrial safety shoes and boots for factories, bulk buyers and distributors.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

/** Homepage: the 19 sections in order (the footer, section 19, lives in the root layout). */
function Index() {
  return (
    <>
      <Hero />
      <Trust />
      <About />
      <ShoeImpactExperience />
      <Stats />
      <OutsoleProtection />
      
      <WhyChoose />
      <Categories />
      <InsideShoe />
      <FeaturedProducts />
      <Technology />
      <Industries />
      <Difference />
      <Manufacturing />
      <Approach />
      <Certifications />
      <Testimonials />
      <BlogSection />
      <FaqSection />
      <CtaBanner />
    </>
  );
}
