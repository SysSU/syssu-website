import Link from 'next/link';
import { type KeyboardEvent, useRef, useState } from 'react';
import { formatPostDate } from '@/lib/sanity/mappers';
import type { BlogPostSummary } from '@/lib/sanity/types';

interface BlogIndexSectionProps {
  posts: readonly BlogPostSummary[];
}

interface TagTab {
  readonly id: string;
  readonly tag: string;
  readonly label: string;
}

const ALL_TAG = 'all';
const PAD_TWO_DIGITS = 2;

const ACTIVE_TAB_CLASS =
  'px-sm py-xs lg:px-md lg:py-sm bg-primary text-on-primary border border-primary font-label text-label-lg uppercase rounded-sm transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

const INACTIVE_TAB_CLASS =
  'px-sm py-xs lg:px-md lg:py-sm bg-surface-container text-on-surface-variant border border-outline-variant font-label text-label-lg uppercase rounded-sm transition-colors duration-state-change ease-state-change hover:bg-surface-container-high hover:text-on-surface hover:border-outline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

function buildTagTabs(posts: readonly BlogPostSummary[]): readonly TagTab[] {
  const uniqueTags = new Set<string>();
  for (const post of posts) {
    for (const tag of post.tags) {
      uniqueTags.add(tag);
    }
  }

  const paddedCount = String(posts.length).padStart(PAD_TWO_DIGITS, '0');
  const sortedTags = Array.from(uniqueTags).sort((a, b) => a.localeCompare(b));
  const seenIds = new Set<string>(['blog-tab-all']);

  const tagTabs: TagTab[] = sortedTags.map((tag, index) => {
    const normalized = tag
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    const baseId = `blog-tab-${normalized.length > 0 ? normalized : 'tag'}`;
    const id = seenIds.has(baseId) ? `${baseId}-${index + 1}` : baseId;
    seenIds.add(id);
    return { id, tag, label: tag };
  });

  return [
    { id: 'blog-tab-all', tag: ALL_TAG, label: `All (${paddedCount})` },
    ...tagTabs,
  ];
}

function getNextTabIndex(
  key: string,
  state: { currentIndex: number; count: number }
): number | null {
  const lastIndex = state.count - 1;
  switch (key) {
    case 'ArrowRight':
      return state.currentIndex === lastIndex ? 0 : state.currentIndex + 1;
    case 'ArrowLeft':
      return state.currentIndex === 0 ? lastIndex : state.currentIndex - 1;
    case 'Home':
      return 0;
    case 'End':
      return lastIndex;
    default:
      return null;
  }
}

interface BlogPostCardProps {
  post: BlogPostSummary;
}

function BlogPostCard({ post }: BlogPostCardProps) {
  return (
    <article className="bg-surface-container border border-outline-variant p-lg flex flex-col justify-between gap-lg transition-colors duration-state-change ease-state-change hover:border-accent">
      <div className="flex flex-col gap-md">
        <div className="pb-sm border-b border-outline-variant flex items-center justify-between gap-sm">
          <div className="flex items-center gap-sm">
            <time
              dateTime={post.publishedAt}
              className="font-label text-label-sm uppercase text-accent tabular-nums"
            >
              {formatPostDate(post.publishedAt)}
            </time>
            {post.featured && (
              <span className="px-xs py-0.5 bg-accent-container text-on-accent-container font-label text-label-sm uppercase">
                FEATURED
              </span>
            )}
          </div>
          <span className="font-label text-label-sm uppercase text-on-surface-variant tabular-nums shrink-0">
            {`${post.readingTimeMinutes} MIN READ`}
          </span>
        </div>

        <div className="flex flex-col gap-xs">
          <h2 className="font-title text-title-md text-on-surface">
            <Link
              href={`/blog/${post.slug}`}
              className="hover:text-accent transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {post.title}
            </Link>
          </h2>
          {post.excerpt.length > 0 && (
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {post.excerpt}
            </p>
          )}
        </div>
      </div>

      <div className="pt-md border-t border-outline-variant flex flex-col gap-md">
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-xs">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-sm py-xs bg-surface-container-high border border-outline-variant font-label text-label-sm uppercase text-on-surface"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-end">
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-xs font-label text-label-lg uppercase text-on-surface hover:text-accent transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span>Read Article</span>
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

export default function BlogIndexSection({ posts }: BlogIndexSectionProps) {
  const [activeTag, setActiveTag] = useState<string>(ALL_TAG);
  const tabRefs = useRef<Map<string, HTMLButtonElement | null>>(new Map());

  const tabs = buildTagTabs(posts);
  const activeTab = tabs.find((tab) => tab.tag === activeTag) ?? tabs[0];
  const visiblePosts =
    activeTag === ALL_TAG
      ? posts
      : posts.filter((post) => post.tags.includes(activeTag));

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ): void {
    const nextIndex = getNextTabIndex(event.key, {
      currentIndex: index,
      count: tabs.length,
    });
    if (nextIndex === null) {
      return;
    }

    const nextTab = tabs.at(nextIndex);
    if (nextTab === undefined) {
      return;
    }

    event.preventDefault();
    setActiveTag(nextTab.tag);
    tabRefs.current.get(nextTab.tag)?.focus();
  }

  return (
    <section className="w-full border-b border-outline-variant bg-surface cosmic-grid-bg">
      <div className="max-w-[1200px] mx-auto px-page-margin-mobile lg:px-page-margin py-xl lg:py-2xl flex flex-col gap-lg lg:gap-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xs lg:gap-md items-end">
          <div className="lg:col-span-1">
            <span className="font-label text-label-lg text-accent tabular-nums">
              06
            </span>
          </div>
          <div className="lg:col-span-3">
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              ENGINEERING BLOG
            </span>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-sm">
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Engineering Notes &amp; QA Field Reports
            </h1>
            <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">
              Practical write-ups on Playwright automation, test strategy,
              cross-system integration testing, and independently verified
              AI-assisted QA workflows.
            </p>
          </div>
        </div>

        {posts.length === 0 ? (
          <div
            data-testid="blog-empty-state"
            className="bg-surface-container border border-outline-variant p-xl flex flex-col gap-md"
          >
            <span className="font-label text-label-sm uppercase text-accent">
              STATUS // NO PUBLISHED ARTICLES YET
            </span>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose">
              New engineering write-ups on test automation, quality strategy,
              and AI-assisted QA will appear here once published in Sanity
              Studio.
            </p>
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-xs px-md py-sm bg-surface-container-high border border-outline-variant font-label text-label-lg uppercase text-on-surface hover:border-accent hover:text-accent transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  arrow_back
                </span>
                <span>Return to Portfolio</span>
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="w-full">
              <div
                role="tablist"
                aria-label="Filter blog posts by tag"
                className="flex flex-wrap items-center gap-xs border-b border-outline-variant pb-md"
              >
                {tabs.map((tab, index) => {
                  const isSelected = tab.tag === activeTag;
                  return (
                    <button
                      key={tab.tag}
                      ref={(node) => {
                        tabRefs.current.set(tab.tag, node);
                      }}
                      type="button"
                      role="tab"
                      id={tab.id}
                      aria-selected={isSelected}
                      aria-controls="panel-blog-posts"
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => {
                        setActiveTag(tab.tag);
                      }}
                      onKeyDown={(event) => {
                        handleTabKeyDown(event, index);
                      }}
                      className={
                        isSelected ? ACTIVE_TAB_CLASS : INACTIVE_TAB_CLASS
                      }
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              role="tabpanel"
              id="panel-blog-posts"
              aria-labelledby={activeTab.id}
              tabIndex={0}
              className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
                {visiblePosts.map((post) => (
                  <BlogPostCard key={post.id} post={post} />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
