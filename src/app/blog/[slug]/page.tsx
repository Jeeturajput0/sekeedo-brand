import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ArticlePage from "@/components/pages/ArticlePage";
import { getPost, posts } from "@/data/content";
import { getPublishedBlog } from "@/lib/cms/public-blog";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (post) return pageMeta(post.title, post.excerpt, "article");
  try {
    const cmsPost = await getPublishedBlog(slug);
    return cmsPost
      ? pageMeta(cmsPost.title, cmsPost.excerpt, "article")
      : pageMeta("Article not found", "This article is not available.");
  } catch {
    return pageMeta("Article not found", "This article is not available.");
  }
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const staticPost = getPost(slug);
  if (staticPost) return <ArticlePage slug={slug} />;
  try {
    const cmsPost = await getPublishedBlog(slug);
    if (!cmsPost) notFound();
    return <ArticlePage slug={slug} initialCmsPost={cmsPost} />;
  } catch {
    notFound();
  }
}
