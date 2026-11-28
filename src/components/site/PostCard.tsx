import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { formatDate, type Post } from "@/data/content";

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Link to="/blog/$slug" params={{ slug: post.slug }} className="block overflow-hidden" tabIndex={-1} aria-hidden="true">
        <img
          src={post.image}
          alt=""
          loading="lazy"
          width={1200}
          height={800}
          className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary-deep">{post.category}</p>
        <h3 className="mt-3 text-lg font-bold leading-snug tracking-normal">
          <Link to="/blog/$slug" params={{ slug: post.slug }} className="hover:text-primary-deep">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
        <div className="mt-auto flex items-center justify-between pt-6 text-sm">
          <time dateTime={post.date} className="text-muted-foreground">
            {formatDate(post.date)}
          </time>
          <Link
            to="/blog/$slug"
            params={{ slug: post.slug }}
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
