"use client";

import { useEffect, useState } from "react";

import type { Product } from "@/data/products";

type CmsProductImage = {
  image?: string;
  gallery?: { src: string; alt?: string }[];
};

type ImageMap = Record<string, CmsProductImage>;

let imageMapRequest: Promise<ImageMap> | null = null;

function loadProductImages() {
  if (!imageMapRequest) {
    imageMapRequest = fetch("/api/catalog/images", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) return {};
        const result = (await response.json()) as {
          data?: { slug: string; image?: string; gallery?: { src: string; alt?: string }[] }[];
        };
        return Object.fromEntries((result.data ?? []).map((item) => [item.slug, item]));
      })
      .catch(() => {
        imageMapRequest = null;
        return {};
      });
  }
  return imageMapRequest;
}

export function useCmsProductImages() {
  const [images, setImages] = useState<ImageMap>({});

  useEffect(() => {
    let active = true;
    void loadProductImages().then((result) => {
      if (active) setImages(result);
    });
    return () => {
      active = false;
    };
  }, []);

  return images;
}

export function withCmsProductImage(product: Product, images: ImageMap): Product {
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
