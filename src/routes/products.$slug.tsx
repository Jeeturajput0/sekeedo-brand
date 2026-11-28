import { createFileRoute, Link, notFound, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";
import { useState } from "react";

import { EnquiryForm } from "@/components/site/EnquiryForm";
import { PageHero } from "@/components/site/PageHero";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { categoryTitle, getProduct, products } from "@/data/products";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? pageMeta(`${loaderData.product.name} ${loaderData.product.sku}`, loaderData.product.summary)
      : [...pageMeta("Product not found", "This product is not in the SKEEDO catalogue."), { name: "robots", content: "noindex" }],
  }),
  component: ProductPage,
  notFoundComponent: ProductNotFound,
  errorComponent: ProductError,
});

function ProductNotFound() {
  return (
    <PageHero eyebrow="Product catalogue" title="Product not found." description="This model is not in the current SKEEDO catalogue.">
      <Button asChild variant="brand" size="pill">
        <Link to="/products">Back to all products</Link>
      </Button>
    </PageHero>
  );
}

function ProductError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <PageHero eyebrow="Product catalogue" title="This product did not load." description="Please try again.">
      <Button
        variant="brand"
        size="pill"
        onClick={() => {
          router.invalidate();
          reset();
        }}
      >
        Try again
      </Button>
    </PageHero>
  );
}

function ProductPage() {
  const { product } = Route.useLoaderData();
  const [activeImage, setActiveImage] = useState(0);
  const shown = product.gallery[activeImage] ?? product.gallery[0];
  const sameCategory = products.filter((p) => p.slug !== product.slug && p.category === product.category);
  const others = products.filter((p) => p.slug !== product.slug && p.category !== product.category);
  const related = [...sameCategory, ...others].slice(0, 3);

  return (
    <>
      <section className="bg-ink pb-10 pt-32 text-on-dark">
        <div className="container-page">
          <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-on-dark-muted hover:text-on-dark">
            <ArrowLeft className="size-4" />
            All products
          </Link>
        </div>
      </section>

      <section className="pb-20 pt-12 lg:pb-28">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-3xl border border-border bg-surface">
              {shown ? (
                <img
                  key={shown.src}
                  src={shown.src}
                  alt={shown.alt}
                  fetchPriority="high"
                  width={900}
                  height={900}
                  className="aspect-square w-full object-cover animate-in fade-in duration-500 motion-reduce:animate-none"
                />
              ) : null}
            </div>
            <ul className="mt-4 grid grid-cols-4 gap-3">
              {product.gallery.map((g, i) => (
                <li key={g.src}>
                  <button
                    type="button"
                    aria-label={`Show image ${i + 1}: ${g.alt}`}
                    aria-pressed={i === activeImage}
                    onClick={() => setActiveImage(i)}
                    className={cn(
                      "block w-full cursor-pointer overflow-hidden rounded-xl border-2 bg-surface transition-colors",
                      i === activeImage ? "border-primary" : "border-transparent hover:border-border",
                    )}
                  >
                    <img src={g.src} alt="" loading="lazy" width={200} height={200} className="aspect-square w-full object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-deep">{categoryTitle(product.category)}</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight sm:text-5xl">{product.name}</h1>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-charcoal px-4 py-1.5 font-display text-sm font-bold tracking-wider text-on-dark">
              Model {product.sku}
            </p>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{product.description}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="brand" size="xl">
                <a href="#quote">Request Bulk Quote</a>
              </Button>
              <Button asChild variant="soft" size="xl">
                <Link to="/contact" search={{ type: "catalogue", product: `${product.name} ${product.sku}` }}>
                  Request Datasheet
                </Link>
              </Button>
            </div>

            <h2 className="mt-12 text-xl font-bold">Product features</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {product.features.map((f) => (
                <li key={f} className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium">
                  <Check className="size-4 shrink-0 text-primary" />
                  {f}
                </li>
              ))}
            </ul>

            <h2 className="mt-12 text-xl font-bold">Technical specifications</h2>
            <dl className="mt-4 overflow-hidden rounded-2xl border border-border">
              {product.specs.map((s) => (
                <div key={s.label} className="grid grid-cols-[40%_1fr] gap-4 px-5 py-3.5 text-sm odd:bg-surface">
                  <dt className="text-muted-foreground">{s.label}</dt>
                  <dd className="font-medium text-foreground">{s.value}</dd>
                </div>
              ))}
            </dl>

            <h2 className="mt-12 text-xl font-bold">Available variants</h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border p-5">
                <dt className="text-sm text-muted-foreground">Sizes</dt>
                <dd className="mt-1 font-display text-lg font-bold">{product.sizes}</dd>
              </div>
              <div className="rounded-2xl border border-border p-5">
                <dt className="text-sm text-muted-foreground">Colours</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {product.colours.map((c) => (
                    <span key={c} className="rounded-full bg-surface px-3 py-1 text-sm font-medium">
                      {c}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
            <p className="mt-6 text-sm text-muted-foreground">
              Specifications are indicative. Confirm against the model datasheet before ordering.
            </p>
          </div>
        </div>
      </section>

      <section id="quote" className="section-y bg-surface">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Request bulk quote"
              title={`Get a quotation for ${product.name}.`}
              description="Share your quantity, sizes and delivery location. Our team will reply with pricing and availability."
            />
          </Reveal>
          <Reveal delay={0.1} className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-9">
            <EnquiryForm key={product.slug} lockType defaultType="bulk" defaultProduct={`${product.name} ${product.sku}`} submitLabel="Request Bulk Quote" />
          </Reveal>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page">
          <SectionHeading eyebrow="Related products" title="You may also consider." />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
