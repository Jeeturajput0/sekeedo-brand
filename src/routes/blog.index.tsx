import { createFileRoute } from "@tanstack/react-router";
import { fallback, zodValidator } from "@tanstack/zod-adapter";
import { z } from "zod";

import { CtaBanner } from "@/components/site/CtaBanner";
import { FilterBar } from "@/components/site/FilterBar";
import { PageHero } from "@/components/site/PageHero";
import { PostCard } from "@/components/site/PostCard";
import { posts } from "@/data/content";
import { pageMeta } from "@/lib/seo";

const searchSchema = z.object({
  category: fallback(z.string(), "all").default("all"),
  q: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/blog/")({
  validateSearch: zodValidator(searchSchema),
  head: () => ({
    meta: pageMeta(
      "Insights & Industry Blog",
      "Articles on industrial footwear safety, choosing safety footwear, workplace protection and footwear technology from SKEEDO.",
    ),
  }),
  component: BlogPage,
});

const options = [
  { value: "all", label: "All Articles" },
  ...Array.from(new Set(posts.map((p) => p.category))).map((c) => ({ value: c, label: c })),
];

function BlogPage() {
  const { category, q } = Route.useSearch();
  const navigate = Route.useNavigate();
  const active = options.some((o) => o.value === category) ? category : "all";
  const term = q.trim().toLowerCase();
  const results = posts.filter(
    (p) =>
      (active === "all" || p.category === active) &&
      (!term || [p.title, p.excerpt, p.category].some((t) => t.toLowerCase().includes(term))),
  );

  return (
    <>
      <PageHero
        eyebrow="Insights & industry blog"
        title="Practical reading on safety footwear."
        description="Guidance for safety officers, procurement teams and distributors."
      />
      <section className="section-y bg-surface">
        <div className="container-page">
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
            placeholder="Search articles"
          />
          {results.length > 0 ? (
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((p) => (
                <li key={p.slug}>
                  <PostCard post={p} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-10 rounded-3xl border border-dashed border-border bg-card px-6 py-16 text-center text-muted-foreground" role="status">
              No articles match your search. Try another topic or term.
            </p>
          )}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
