import { resolveSanityImageUrl } from './image';
import { pickNonEmptyString, pickStringList } from './mapperUtils';
import type {
  BlogBodyBlock,
  BlogCoverImage,
  BlogPost,
  BlogPostSummary,
  RawSanityPost,
} from './types';

const WORDS_PER_MINUTE = 220;
const MINIMUM_READING_MINUTES = 1;
const COVER_IMAGE_WIDTH = 1400;

function extractTextFromBlock(block: BlogBodyBlock): string {
  if ('code' in block && typeof block.code === 'string') {
    return block.code;
  }

  if ('children' in block && Array.isArray(block.children)) {
    return block.children
      .map((child) =>
        'text' in child && typeof child.text === 'string' ? child.text : ''
      )
      .join(' ');
  }

  return '';
}

export function estimateReadingTimeMinutes(
  body: readonly BlogBodyBlock[] | undefined
): number {
  if (body === undefined || body.length === 0) {
    return MINIMUM_READING_MINUTES;
  }

  const combinedText = body.map(extractTextFromBlock).join(' ').trim();
  if (combinedText.length === 0) {
    return MINIMUM_READING_MINUTES;
  }

  const wordCount = combinedText.split(/\s+/).length;
  return Math.max(
    MINIMUM_READING_MINUTES,
    Math.ceil(wordCount / WORDS_PER_MINUTE)
  );
}

function extractSlug(slug: RawSanityPost['slug']): string | null {
  if (typeof slug === 'string' && slug.trim().length > 0) {
    return slug.trim();
  }

  if (
    slug !== null &&
    typeof slug === 'object' &&
    typeof slug.current === 'string' &&
    slug.current.trim().length > 0
  ) {
    return slug.current.trim();
  }

  return null;
}

function mapCoverImage(
  coverImage: RawSanityPost['coverImage'],
  fallbackAlt: string
): BlogCoverImage | null {
  const url = resolveSanityImageUrl(coverImage, COVER_IMAGE_WIDTH);
  if (url === null) {
    return null;
  }

  const caption =
    typeof coverImage?.caption === 'string' &&
    coverImage.caption.trim().length > 0
      ? coverImage.caption.trim()
      : null;

  return {
    url,
    alt: pickNonEmptyString(coverImage?.alt, fallbackAlt),
    caption,
  };
}

export function mapBlogPostSummary(raw: RawSanityPost): BlogPostSummary | null {
  const slug = extractSlug(raw.slug);
  if (
    slug === null ||
    typeof raw.title !== 'string' ||
    raw.title.trim().length === 0 ||
    typeof raw.publishedAt !== 'string' ||
    raw.publishedAt.trim().length === 0
  ) {
    return null;
  }

  const title = raw.title.trim();
  const updatedAt =
    typeof raw.updatedAt === 'string' && raw.updatedAt.trim().length > 0
      ? raw.updatedAt.trim()
      : null;

  return {
    id: pickNonEmptyString(raw._id, slug),
    title,
    slug,
    publishedAt: raw.publishedAt.trim(),
    updatedAt,
    excerpt: pickNonEmptyString(raw.excerpt, ''),
    tags: pickStringList(raw.tags, []),
    featured: raw.featured === true,
    coverImage: mapCoverImage(raw.coverImage, title),
    readingTimeMinutes: estimateReadingTimeMinutes(raw.body),
  };
}

export function mapBlogPost(raw: RawSanityPost): BlogPost | null {
  const summary = mapBlogPostSummary(raw);
  if (summary === null) {
    return null;
  }

  return {
    ...summary,
    body: raw.body ?? [],
  };
}

export function formatPostDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }

  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    timeZone: 'UTC',
  })
    .format(parsed)
    .toUpperCase();
}

export function isSafeHref(href: string | undefined): href is string {
  if (typeof href !== 'string') {
    return false;
  }

  const trimmed = href.trim();
  if (
    (trimmed.startsWith('/') && !trimmed.startsWith('//')) ||
    trimmed.startsWith('#')
  ) {
    return true;
  }

  try {
    const parsed = new URL(trimmed);
    return (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'http:' ||
      parsed.protocol === 'mailto:'
    );
  } catch {
    return false;
  }
}
