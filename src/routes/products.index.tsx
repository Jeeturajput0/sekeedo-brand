import { createFileRoute, Link } from "@tanstack/react-router";
import { fallback, zodValidator } from "@tanstack/zod-adapter";
import { PackageSearch } from "lucide-react";
import { z } from "zod";

import { CtaBanner } from "@/components/site/CtaBanner";
import { FilterBar } from "@/components/site/FilterBar";
import { PageHero } from "@/components/site/PageHero";
import { ProductCard } from "@/components/site/ProductCard";
import { Button } from "@/components/ui/button";
import { categories, categoryTitle, products } from "@/data/products";
import { pageMeta } from "@/lib/seo";

const searchSchema = z.object({
  category: fallback(z.string(), "all").default("all"),
  q: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/products/")({
  validateSearch: zodValidator(searchSchema),
  head: () => ({
    meta: pageMeta(
      "Products",
      "Browse the SKEEDO catalogue of industrial safety shoes, boots and specialised footwear. Filter by category and request a bulk quotation.",
    ),
  }),
  component: ProductsPage,
});

const options = [{ value: "all", label: "All Products" }, ...categories.map((c) => ({ value: c.slug, label: c.title }))];

function ProductsPage() {
  const { category, q } = Route.useSearch();
  const navigate = Route.useNavigate();
  const activeCategory = options.some((o) => o.value === category) ? category : "all";
  const term = q.trim().toLowerCase();

  const results = products.filter((p) => {
    if (activeCategory !== "all" && p.category !== activeCategory) return false;
    if (!term) return true;
    return [p.name, p.sku, p.summary, categoryTitle(p.category), ...p.features].some((t) => t.toLowerCase().includes(term));
  });

  return (
    <>
      <PageHero
        eyebrow="Product catalogue"
        title="SKEEDO safety footwear."
        description="Our own range of industrial safety shoes and boots. Open a model for specifications, or request a bulk quotation directly."
      />

      <section className="section-y bg-surface">
        <div className="container-page">
          <FilterBar
            label="Filter by category"
            options={options}
            value={activeCategory}
            onChange={(value) =>
              navigate({ to: ".", search: (prev) => ({ ...prev, category: value }), replace: true, resetScroll: false })
            }
            query={q}
            onQuery={(query) =>
              navigate({ to: ".", search: (prev) => ({ ...prev, q: query }), replace: true, resetScroll: false })
            }
            placeholder="Search by name, SKU or feature"
          />

          <p className="mt-8 text-sm text-muted-foreground" role="status">
            Showing {results.length} of {products.length} products
            {activeCategory !== "all" ? ` in ${categoryTitle(activeCategory)}` : ""}
          </p>

          {results.length > 0 ? (
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((p) => (
                <li key={p.slug}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-6 flex flex-col items-center rounded-3xl border border-dashed border-border bg-card px-6 py-20 text-center">
              <PackageSearch className="size-12 text-muted-foreground" />
              <h2 className="mt-5 text-2xl font-extrabold">No products match your search.</h2>
              <p className="mt-2 max-w-md text-muted-foreground">
                Try a different term or category, or tell us what you need and we will suggest a model.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button variant="dark" size="pill" onClick={() => navigate({ to: ".", search: { category: "all", q: "" }, replace: true })}>
                  Clear filters
                </Button>
                <Button asChild variant="soft" size="pill">
                  <Link to="/contact" search={{ type: "bulk" }}>
                    Ask our team
                  </Link>
                </Button>
              </div>
            </div>
          )}

          <p className="mt-10 text-sm text-muted-foreground">
            Specifications shown are indicative. Confirm details against the datasheet for each model before ordering.
          </p>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
