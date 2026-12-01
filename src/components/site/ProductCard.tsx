"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { categoryTitle, type Product } from "@/data/products";
import { useCmsImageCatalog, withCmsProductImage } from "@/hooks/use-cms-product-images";

export function ProductCard({ product }: { product: Product }) {
  const cmsImages = useCmsImageCatalog();
  const displayedProduct = withCmsProductImage(product, cmsImages.products);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => setImageFailed(false), [displayedProduct.image]);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-lift">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-surface"
        aria-label={`${product.name} ${product.sku} details`}
      >
        <Image
          src={imageFailed ? product.image : displayedProduct.image}
          alt={`${product.name} ${product.sku} safety footwear`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
          onError={() => setImageFailed(true)}
        />
        <span className="absolute left-4 top-4 rounded-full bg-charcoal px-3 py-1 font-display text-xs font-bold tracking-wider text-on-dark">
          {product.sku}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary-deep">
          {categoryTitle(product.category)}
        </p>
        <h3 className="mt-2 text-xl font-extrabold text-foreground">
          <Link href={`/products/${product.slug}`} className="hover:text-primary-deep">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.summary}</p>
        <ul className="mt-4 space-y-1.5">
          {product.features.slice(0, 3).map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm text-foreground">
              <Check className="size-4 shrink-0 text-primary" />
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-auto grid grid-cols-2 gap-2 pt-6">
          <Button asChild variant="soft" className="h-10 px-3">
            <Link href={`/products/${product.slug}`}>
              View Details
              <ArrowUpRight />
            </Link>
          </Button>
          <Button asChild variant="brand" className="h-10 px-3 shadow-none">
            <Link
              href={{
                pathname: "/contact",
                query: { type: "bulk", product: `${product.name} ${product.sku}` },
              }}
            >
              Bulk Quote
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
