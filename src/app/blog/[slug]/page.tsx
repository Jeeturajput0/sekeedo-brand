import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ArticlePage from "@/components/pages/ArticlePage";
import { getPost, posts } from "@/data/content";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  return post
    ? pageMeta(post.title, post.excerpt, "article")
    : pageMeta("Article not found", "This article is not available.");
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!getPost(slug)) notFound();
  return <ArticlePage slug={slug} />;
}
