import {
  DEFAULT_PORTFOLIO_DATA,
  DEFAULT_SITE_SETTINGS,
  type PortfolioData,
  type SiteSettings,
} from '@data/portfolio';
import { getSanityClient } from './client';
import {
  mapBlogPost,
  mapBlogPostSummary,
  mapPortfolioData,
  mapSiteSettings,
} from './mappers';
import {
  ALL_POSTS_QUERY,
  ALL_POST_SLUGS_QUERY,
  PORTFOLIO_QUERY,
  POST_BY_SLUG_QUERY,
  SITE_SETTINGS_QUERY,
} from './queries';
import type {
  BlogPost,
  BlogPostSummary,
  RawSanityCapability,
  RawSanityExperience,
  RawSanityPost,
  RawSanityProject,
  RawSanitySiteSettings,
} from './types';

interface RawPortfolioQueryResult {
  readonly siteSettings?: RawSanitySiteSettings | null;
  readonly capabilities?: readonly RawSanityCapability[] | null;
  readonly projects?: readonly RawSanityProject[] | null;
  readonly experience?: readonly RawSanityExperience[] | null;
}

export async function getPortfolioData(): Promise<PortfolioData> {
  const client = getSanityClient();
  if (client === null) {
    return DEFAULT_PORTFOLIO_DATA;
  }

  try {
    const raw = await client.fetch<RawPortfolioQueryResult>(PORTFOLIO_QUERY);
    return mapPortfolioData(raw);
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const client = getSanityClient();
  if (client === null) {
    return DEFAULT_SITE_SETTINGS;
  }

  try {
    const raw = await client.fetch<RawSanitySiteSettings | null>(
      SITE_SETTINGS_QUERY
    );
    return mapSiteSettings(raw);
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function getAllBlogPosts(): Promise<readonly BlogPostSummary[]> {
  const client = getSanityClient();
  if (client === null) {
    return [];
  }

  try {
    const rawPosts = await client.fetch<readonly RawSanityPost[] | null>(
      ALL_POSTS_QUERY
    );
    if (rawPosts === null) {
      return [];
    }

    return rawPosts
      .map(mapBlogPostSummary)
      .filter((post): post is BlogPostSummary => post !== null);
  } catch {
    return [];
  }
}

export async function getBlogPostBySlug(
  slug: string
): Promise<BlogPost | null> {
  const client = getSanityClient();
  if (client === null) {
    return null;
  }

  try {
    const rawPost = await client.fetch<RawSanityPost | null>(
      POST_BY_SLUG_QUERY,
      { slug }
    );
    if (rawPost === null) {
      return null;
    }

    return mapBlogPost(rawPost);
  } catch {
    return null;
  }
}

export async function getAllBlogPostSlugs(): Promise<readonly string[]> {
  const client = getSanityClient();
  if (client === null) {
    return [];
  }

  try {
    const slugs = await client.fetch<readonly string[] | null>(
      ALL_POST_SLUGS_QUERY
    );
    if (slugs === null) {
      return [];
    }

    return slugs.filter(
      (slug): slug is string =>
        typeof slug === 'string' && slug.trim().length > 0
    );
  } catch {
    return [];
  }
}
