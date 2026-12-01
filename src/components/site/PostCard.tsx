"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

import { formatDate, type Post } from "@/data/content";
import { useCmsImageCatalog, withCmsContentImage } from "@/hooks/use-cms-product-images";

export function PostCard({ post }: { post: Post }) {
  const cmsImages = useCmsImageCatalog();
  const displayedPost = withCmsContentImage(post, cmsImages.blogs);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => setImageFailed(false), [displayedPost.image]);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Link
        href={`/blog/${post.slug}`}
        className="block overflow-hidden"
        tabIndex={-1}
        aria-hidden="true"
      >
        {(imageFailed ? post.image : displayedPost.image) ? (
          <Image
            src={(imageFailed ? post.image : displayedPost.image)!}
            alt=""
            width={1200}
            height={800}
            className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="aspect-[16/10] bg-surface" />
        )}
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary-deep">
          {post.category}
        </p>
        <h3 className="mt-3 text-lg font-bold leading-snug tracking-normal">
          <Link href={`/blog/${post.slug}`} className="hover:text-primary-deep">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
        <div className="mt-auto flex items-center justify-between pt-6 text-sm">
          {post.date ? (
            <time dateTime={post.date} className="text-muted-foreground">
              {formatDate(post.date)}
            </time>
          ) : (
            <span />
          )}
          <Link
            href={`/blog/${post.slug}`}
            aria-label={`Read article: ${post.title}`}
            className="inline-flex items-center gap-1.5 font-semibold text-foreground hover:text-primary-deep"
          >
            Read Article
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
