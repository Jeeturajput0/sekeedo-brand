import { createFileRoute, Link, notFound, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, Clock } from "lucide-react";

import { CtaBanner } from "@/components/site/CtaBanner";
import { PageHero } from "@/components/site/PageHero";
import { PostCard } from "@/components/site/PostCard";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { formatDate, getPost, posts } from "@/data/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? pageMeta(loaderData.post.title, loaderData.post.excerpt, "article")
      : [...pageMeta("Article not found", "This article is not available."), { name: "robots", content: "noindex" }],
  }),
  component: ArticlePage,
  notFoundComponent: ArticleNotFound,
  errorComponent: ArticleError,
});

function ArticleNotFound() {
  return (
    <PageHero eyebrow="Insights" title="Article not found." description="This article is not available.">
      <Button asChild variant="brand" size="pill">
        <Link to="/blog">Back to all insights</Link>
      </Button>
    </PageHero>
  );
}

function ArticleError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <PageHero eyebrow="Insights" title="This article did not load." description="Please try again.">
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

function ArticlePage() {
  const { post } = Route.useLoaderData();
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <PageHero eyebrow={post.category} title={post.title} description={post.excerpt} image={post.image} />
      <article className="py-16 lg:py-24">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-border pb-6 text-sm text-muted-foreground">
              <Link to="/blog" className="inline-flex items-center gap-2 font-semibold text-foreground hover:text-primary-deep">
                <ArrowLeft className="size-4" />
                All insights
              </Link>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-4" />
                {post.readMinutes} min read
              </span>
            </div>
            <div className="mt-10 space-y-6 text-lg leading-[1.8] text-foreground">
              {post.body.map((para, i) => (
                <p key={i} className={i === 0 ? "text-xl font-medium leading-[1.7]" : undefined}>
                  {para}
                </p>
              ))}
            </div>
            <div className="mt-12 rounded-3xl bg-soft-orange p-8">
              <h2 className="text-2xl font-extrabold">Need help choosing a model?</h2>
              <p className="mt-2 text-muted-foreground">Tell us about your roles and work areas and we will suggest suitable styles.</p>
              <Button asChild variant="brand" size="pill" className="mt-5">
                <Link to="/contact" search={{ type: "bulk" }}>
                  Request a Quote
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </article>
      <section className="section-y bg-surface">
        <div className="container-page">
          <SectionHeading eyebrow="Keep reading" title="More insights." />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
