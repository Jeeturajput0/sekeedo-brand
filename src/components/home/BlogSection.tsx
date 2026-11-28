import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { PostCard } from "@/components/site/PostCard";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { posts } from "@/data/content";

export function BlogSection() {
  return (
    <section className="section-y bg-background">
      <div className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Insights & industry blog"
              title="Practical reading for safety and procurement teams."
            />
          </Reveal>
          <Button asChild variant="soft" size="pill" className="shrink-0 self-start sm:self-auto">
            <Link to="/blog">
              Explore All Insights
              <ArrowRight />
            </Link>
          </Button>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={0.06 * i} className="h-full">
                <PostCard post={p} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
