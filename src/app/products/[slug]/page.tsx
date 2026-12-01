import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ProductDetailPage from "@/components/pages/ProductDetailPage";
import { getProduct, products } from "@/data/products";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  return product
    ? pageMeta(`${product.name} ${product.sku}`, product.summary)
    : pageMeta("Product not found", "This product is not in the SKEEDO catalogue.");
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!getProduct(slug)) notFound();
  return <ProductDetailPage slug={slug} />;
}
