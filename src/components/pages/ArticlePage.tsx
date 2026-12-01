"use client";

import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";

import { CtaBanner } from "@/components/site/CtaBanner";
import { PageHero } from "@/components/site/PageHero";
import { PostCard } from "@/components/site/PostCard";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { formatDate, getPost, posts } from "@/data/content";
import { pageMeta } from "@/lib/seo";
import { useCmsImageCatalog, withCmsContentImage } from "@/hooks/use-cms-product-images";
import { sanitizeHtml } from "@/lib/cms/sanitize-html";

type CmsArticle = {
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  image: string;
  readMinutes: number;
  body: string;
};

export default function ArticlePage({
  slug,
  initialCmsPost,
}: {
  slug: string;
  initialCmsPost?: CmsArticle;
}) {
  const cmsImages = useCmsImageCatalog();
  const fallbackPost =
    getPost(slug) ??
    (initialCmsPost
      ? { ...initialCmsPost, body: [] as string[] }
      : {
          slug,
          title: "",
          category: "",
          date: "",
          excerpt: "",
          image: "",
          readMinutes: 1,
          body: [] as string[],
        });
  const cmsPost = cmsImages.blogs[slug] ?? initialCmsPost;
  const post = withCmsContentImage(fallbackPost, cmsImages.blogs);
  const articleTitle = cmsPost?.title || post.title;
  const articleExcerpt = cmsPost?.excerpt || post.excerpt;
  const articleCategory = cmsPost?.category || post.category;
  const articleDate = cmsPost?.date || post.date;
  const articleBody = typeof cmsPost?.body === "string" ? sanitizeHtml(cmsPost.body) : "";
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={articleCategory}
        title={articleTitle}
        description={articleExcerpt}
        image={post.image}
      />
      <article className="py-8 lg:py-12">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-border pb-6 text-sm text-muted-foreground">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 font-semibold text-foreground hover:text-primary-deep"
              >
                <ArrowLeft className="size-4" />
                All insights
              </Link>
              {articleDate ? <time dateTime={articleDate}>{formatDate(articleDate)}</time> : null}
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-4" />
                {post.readMinutes} min read
              </span>
            </div>
            {articleBody ? (
              <div
                className="rich-text-preview mt-5 text-lg leading-[1.8] text-foreground"
                dangerouslySetInnerHTML={{ __html: articleBody }}
              />
            ) : (
              <div className="mt-5 space-y-3 text-lg leading-[1.8] text-foreground">
                {post.body.map((para, i) => (
                  <p key={i} className={i === 0 ? "text-xl font-medium leading-[1.7]" : undefined}>
                    {para}
                  </p>
                ))}
              </div>
            )}
            <div className="mt-6 rounded-3xl bg-soft-orange p-8">
              <h2 className="text-2xl font-extrabold">Need help choosing a model?</h2>
              <p className="mt-2 text-muted-foreground">
                Tell us about your roles and work areas and we will suggest suitable styles.
              </p>
              <Button asChild variant="brand" size="pill" className="mt-5">
                <Link href="/contact?type=bulk">Request a Quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </article>
      <section className="section-y bg-surface">
        <div className="container-page">
          <SectionHeading eyebrow="Keep reading" title="More insights." />
          <ul className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => (
              <li key={p.slug}>
                <PostCard post={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
