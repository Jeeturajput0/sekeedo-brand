import { createFileRoute, Link } from "@tanstack/react-router";
import { fallback, zodValidator } from "@tanstack/zod-adapter";
import { ArrowRight } from "lucide-react";
import { z } from "zod";

import { FaqList } from "@/components/site/FaqList";
import { FilterBar } from "@/components/site/FilterBar";
import { PageHero } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import { faqCategories, faqs } from "@/data/content";
import { pageMeta } from "@/lib/seo";

const searchSchema = z.object({
  category: fallback(z.string(), "all").default("all"),
  q: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/faq")({
  validateSearch: zodValidator(searchSchema),
  head: () => ({
    meta: pageMeta(
      "FAQ",
      "Answers to common questions about SKEEDO safety footwear, bulk quotations, distributor partnerships and product documentation.",
    ),
  }),
  component: FaqPage,
});

const options = [{ value: "all", label: "All" }, ...faqCategories.map((c) => ({ value: c, label: c }))];

function FaqPage() {
  const { category, q } = Route.useSearch();
  const navigate = Route.useNavigate();
  const active = options.some((o) => o.value === category) ? category : "all";
  const term = q.trim().toLowerCase();
  const groups = faqCategories
    .filter((c) => active === "all" || c === active)
    .map((c) => ({
      category: c,
      items: faqs.filter((f) => f.category === c && (!term || `${f.q} ${f.a}`.toLowerCase().includes(term))),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <>
      <PageHero
        eyebrow="Frequently asked questions"
        title="How can we help?"
        description="Search the questions we hear most from buyers and partners, or browse by topic."
      />
      <section className="section-y bg-surface">
        <div className="container-page">
          <div className="mx-auto max-w-4xl">
            <FilterBar
              label="Filter by topic"
              options={options}
              value={active}
              onChange={(value) =>
                navigate({ to: ".", search: (prev) => ({ ...prev, category: value }), replace: true, resetScroll: false })
              }
              query={q}
              onQuery={(query) =>
                navigate({ to: ".", search: (prev) => ({ ...prev, q: query }), replace: true, resetScroll: false })
              }
              placeholder="Search questions"
            />

            {groups.length > 0 ? (
              <div className="mt-10 space-y-12">
                {groups.map((g) => (
                  <section key={g.category} aria-labelledby={`faq-${g.category}`}>
                    <h2 id={`faq-${g.category}`} className="mb-5 text-2xl font-extrabold">
                      {g.category}
                    </h2>
                    <FaqList items={g.items} />
                  </section>
                ))}
              </div>
            ) : (
              <p className="mt-10 rounded-3xl border border-dashed border-border bg-card px-6 py-16 text-center text-muted-foreground" role="status">
                No questions match your search.
              </p>
            )}

            <div className="mt-14 flex flex-col items-start gap-5 rounded-3xl bg-charcoal p-8 text-on-dark sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <div>
                <h2 className="text-2xl font-extrabold">Still have a question?</h2>
                <p className="mt-1 text-on-dark-muted">Our team answers business enquiries during working hours.</p>
              </div>
              <Button asChild variant="brand" size="pill" className="shrink-0">
                <Link to="/contact">
                  Contact Our Team
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
