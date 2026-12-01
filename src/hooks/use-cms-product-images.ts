"use client";

import { useEffect, useState } from "react";

import type { Testimonial } from "@/data/content";
import type { Product } from "@/data/products";

type CmsProductImage = {
  image?: string;
  gallery?: { src: string; alt?: string }[];
};

type CmsContentImage = {
  image?: string;
  title?: string;
  category?: string;
  date?: string;
  excerpt?: string;
  readMinutes?: number;
  body?: string;
};
type CmsBannerImage = { desktopImage?: string; mobileImage?: string };

type CmsImageCatalog = {
  products: Record<string, CmsProductImage>;
  categories: Record<string, CmsContentImage>;
  industries: Record<string, CmsContentImage>;
  blogs: Record<string, CmsContentImage>;
  banners: CmsBannerImage[];
  testimonials: Testimonial[];
};

const emptyCatalog: CmsImageCatalog = {
  products: {},
  categories: {},
  industries: {},
  blogs: {},
  banners: [],
  testimonials: [],
};

let imageCatalogRequest: Promise<CmsImageCatalog> | null = null;

function imageMap<T extends { slug: string }>(records: T[] | undefined) {
  return Object.fromEntries((records ?? []).map((record) => [record.slug, record]));
}

function loadCmsImageCatalog() {
  if (!imageCatalogRequest) {
    imageCatalogRequest = fetch("/api/catalog/images", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) return emptyCatalog;
        const result = (await response.json()) as {
          data?: {
            products?: {
              slug: string;
              image?: string;
              gallery?: { src: string; alt?: string }[];
            }[];
            categories?: { slug: string; image?: string }[];
            industries?: { slug: string; image?: string }[];
            blogs?: ({ slug: string } & CmsContentImage)[];
            banners?: CmsBannerImage[];
            testimonials?: Testimonial[];
          };
        };
        const data = result.data;
        return {
          products: imageMap(data?.products),
          categories: imageMap(data?.categories),
          industries: imageMap(data?.industries),
          blogs: imageMap(data?.blogs),
          banners: data?.banners ?? [],
          testimonials: data?.testimonials ?? [],
        };
      })
      .catch(() => {
        imageCatalogRequest = null;
        return emptyCatalog;
      });
  }
  return imageCatalogRequest;
}

export function useCmsImageCatalog() {
  const [catalog, setCatalog] = useState<CmsImageCatalog>(emptyCatalog);

  useEffect(() => {
    let active = true;
    void loadCmsImageCatalog().then((result) => {
      if (active) setCatalog(result);
    });
    return () => {
      active = false;
    };
  }, []);

  return catalog;
}

export function withCmsProductImage(
  product: Product,
  images: CmsImageCatalog["products"],
): Product {
  const cmsImage = images[product.slug];
  if (!cmsImage) return product;

  const cmsGallery = (cmsImage.gallery ?? [])
    .filter((image) => typeof image.src === "string" && image.src.trim())
    .map((image) => ({ src: image.src, alt: image.alt || product.name }));
  const gallery = cmsImage.image
    ? [
        { src: cmsImage.image, alt: product.name },
        ...cmsGallery.filter((image) => image.src !== cmsImage.image),
      ]
    : cmsGallery.length
      ? cmsGallery
      : product.gallery;

  return {
    ...product,
    image: cmsImage.image || gallery[0]?.src || product.image,
    gallery,
  };
}

export function withCmsContentImage<T extends { slug: string; image: string }>(
  content: T,
  images: Record<string, CmsContentImage>,
): T {
  return { ...content, image: images[content.slug]?.image || content.image };
}
