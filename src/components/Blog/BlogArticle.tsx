import Image from 'next/image';
import Link from 'next/link';
import { formatPostDate } from '@/lib/sanity/mappers';
import type { BlogPost } from '@/lib/sanity/types';
import PortableTextRenderer from './PortableTextRenderer';

interface BlogArticleProps {
  post: BlogPost;
}

const COVER_IMAGE_WIDTH = 1400;
const COVER_IMAGE_HEIGHT = 788;

export default function BlogArticle({ post }: BlogArticleProps) {
  return (
    <article className="w-full border-b border-outline-variant bg-surface">
      <div className="max-w-[1200px] mx-auto px-page-margin-mobile lg:px-page-margin py-xl lg:py-2xl flex flex-col gap-xl">
        <div className="flex flex-col gap-lg pb-xl border-b border-outline-variant">
          <div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-xs font-label text-label-lg uppercase text-on-surface-variant hover:text-accent transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                arrow_back
              </span>
              <span>Back to Blog</span>
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-md font-label text-label-sm uppercase">
            <time
              dateTime={post.publishedAt}
              className="text-accent tabular-nums"
            >
              {`PUBLISHED // ${formatPostDate(post.publishedAt)}`}
            </time>
            {post.updatedAt !== null && (
              <time
                dateTime={post.updatedAt}
                className="text-on-surface-variant tabular-nums"
              >
                {`UPDATED // ${formatPostDate(post.updatedAt)}`}
              </time>
            )}
            <span className="text-on-surface-variant tabular-nums">
              {`${post.readingTimeMinutes} MIN READ`}
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance max-w-4xl">
            {post.title}
          </h1>

          {post.excerpt.length > 0 && (
            <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">
              {post.excerpt}
            </p>
          )}

          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-xs">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-sm py-xs bg-surface-container border border-outline-variant font-label text-label-sm uppercase text-on-surface"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {post.coverImage !== null && (
          <figure className="border border-outline bg-surface-container">
            <div className="relative w-full overflow-hidden bg-surface-container-low">
              <Image
                src={post.coverImage.url}
                alt={post.coverImage.alt}
                width={COVER_IMAGE_WIDTH}
                height={COVER_IMAGE_HEIGHT}
                priority
                className="w-full h-auto object-cover"
              />
            </div>
            {post.coverImage.caption !== null && (
              <figcaption className="px-md py-sm border-t border-outline-variant bg-surface-container-lowest font-label text-label-sm uppercase text-on-surface-variant">
                {post.coverImage.caption}
              </figcaption>
            )}
          </figure>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg">
          <div className="lg:col-span-9">
            <PortableTextRenderer value={post.body} />
          </div>
        </div>

        <div className="pt-xl border-t border-outline-variant flex flex-wrap items-center justify-between gap-md">
          <Link
            href="/blog"
            className="inline-flex items-center gap-xs px-md py-sm bg-surface-container border border-outline-variant font-label text-label-lg uppercase text-on-surface hover:border-accent hover:text-accent transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              arrow_back
            </span>
            <span>All Articles</span>
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-xs px-md py-sm bg-primary text-on-primary font-label text-label-lg uppercase hover:bg-accent hover:text-on-accent transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span>Discuss a Role</span>
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              arrow_forward
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
