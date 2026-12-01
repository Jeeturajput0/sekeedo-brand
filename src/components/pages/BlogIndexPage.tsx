"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { CtaBanner } from "@/components/site/CtaBanner";
import { FilterBar } from "@/components/site/FilterBar";
import { PageHero } from "@/components/site/PageHero";
import { PostCard } from "@/components/site/PostCard";
import { posts } from "@/data/content";
import { pageMeta } from "@/lib/seo";

const options = [
  { value: "all", label: "All Articles" },
  ...Array.from(new Set(posts.map((p) => p.category))).map((c) => ({ value: c, label: c })),
];

function BlogPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const category = searchParams.get("category") ?? "all";
  const q = searchParams.get("q") ?? "";
  const updateSearch = (patch: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(patch)) {
      if (value) params.set(key, value);
      else params.delete(key);
    }
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };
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
            onChange={(value) => updateSearch({ category: value })}
            query={q}
            onQuery={(query) => updateSearch({ q: query })}
            placeholder="Search articles"
          />
          {results.length > 0 ? (
            <ul className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((p) => (
                <li key={p.slug}>
                  <PostCard post={p} />
                </li>
              ))}
            </ul>
          ) : (
            <p
              className="mt-5 rounded-3xl border border-dashed border-border bg-card px-6 py-8 text-center text-muted-foreground"
              role="status"
            >
              No articles match your search. Try another topic or term.
            </p>
          )}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}

export default BlogPage;
