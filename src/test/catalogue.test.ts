import { describe, expect, it } from "vitest";

import { getPost, posts } from "@/data/content";
import { getProduct, products } from "@/data/products";
import { pageMeta } from "@/lib/seo";

describe("mock catalogue data", () => {
  it("has unique slugs for every product and article", () => {
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
    expect(new Set(posts.map((p) => p.slug)).size).toBe(posts.length);
  });

  it("resolves known slugs and rejects unknown ones", () => {
    expect(getProduct(products[0]!.slug)?.name).toBe(products[0]!.name);
    expect(getPost(posts[0]!.slug)?.title).toBe(posts[0]!.title);
    expect(getProduct("does-not-exist")).toBeUndefined();
    expect(getPost("does-not-exist")).toBeUndefined();
  });
});

describe("page metadata", () => {
  it("builds a full title without duplicating the brand", () => {
    expect(pageMeta("Products", "Description").title).toBe("Products | SKEEDO");
    expect(pageMeta("SKEEDO | Home", "Description").title).toBe("SKEEDO | Home");
  });
});
