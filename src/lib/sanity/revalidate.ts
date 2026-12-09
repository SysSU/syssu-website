export interface RevalidatePayload {
  readonly _type?: string;
  readonly slug?: string | { readonly current?: string | null } | null;
  readonly paths?: readonly string[];
}

export interface PathResolutionResult {
  readonly ok: boolean;
  readonly paths: readonly string[];
  readonly error?: string;
}

const SLUG_ALLOWED_CHARS_PATTERN = /^[a-z0-9-]+$/;
const PORTFOLIO_TYPES = new Set([
  'siteSettings',
  'capability',
  'project',
  'experience',
]);
const STATIC_ALLOWLISTED_PATHS = new Set(['/', '/blog']);
const BLOG_PREFIX = '/blog/';

export function isValidBlogSlug(slug: string): boolean {
  if (!SLUG_ALLOWED_CHARS_PATTERN.test(slug)) {
    return false;
  }

  return !slug.startsWith('-') && !slug.endsWith('-') && !slug.includes('--');
}

export function isAllowlistedRevalidatePath(path: string): boolean {
  if (STATIC_ALLOWLISTED_PATHS.has(path)) {
    return true;
  }

  if (path.startsWith(BLOG_PREFIX)) {
    const slug = path.slice(BLOG_PREFIX.length);
    return isValidBlogSlug(slug);
  }

  return false;
}

function extractPayloadSlug(slug: RevalidatePayload['slug']): string | null {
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

function resolveExplicitPaths(paths: readonly string[]): PathResolutionResult {
  if (paths.length === 0) {
    return {
      ok: false,
      paths: [],
      error: 'At least one valid path is required.',
    };
  }

  const uniquePaths = new Set<string>();
  for (const rawPath of paths) {
    if (typeof rawPath !== 'string' || !isAllowlistedRevalidatePath(rawPath)) {
      return {
        ok: false,
        paths: [],
        error: 'Request contains a disallowed revalidation path.',
      };
    }
    uniquePaths.add(rawPath);
  }

  return { ok: true, paths: Array.from(uniquePaths) };
}

function resolvePostPaths(
  slugValue: RevalidatePayload['slug']
): PathResolutionResult {
  const slug = extractPayloadSlug(slugValue);
  if (slug === null) {
    return { ok: true, paths: ['/blog'] };
  }

  if (!isValidBlogSlug(slug)) {
    return {
      ok: false,
      paths: [],
      error: 'Invalid blog slug format.',
    };
  }

  return { ok: true, paths: ['/blog', `/blog/${slug}`] };
}

export function resolveRevalidatePaths(
  payload: RevalidatePayload | null | undefined
): PathResolutionResult {
  if (payload === null || payload === undefined) {
    return { ok: true, paths: ['/'] };
  }

  if (Array.isArray(payload.paths)) {
    return resolveExplicitPaths(payload.paths);
  }

  if (payload._type === 'post') {
    return resolvePostPaths(payload.slug);
  }

  if (typeof payload._type === 'string' && PORTFOLIO_TYPES.has(payload._type)) {
    return { ok: true, paths: ['/', '/blog'] };
  }

  if (payload._type === undefined) {
    return { ok: true, paths: ['/'] };
  }

  return {
    ok: false,
    paths: [],
    error: 'Unsupported document type for revalidation.',
  };
}

export function extractBearerOrHeaderSecret(headers: {
  readonly authorization?: string | string[];
  readonly 'x-sanity-revalidate-secret'?: string | string[];
}): string | null {
  const directHeader = headers['x-sanity-revalidate-secret'];
  if (typeof directHeader === 'string' && directHeader.trim().length > 0) {
    return directHeader.trim();
  }

  const authHeader = headers.authorization;
  if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice('Bearer '.length).trim();
    return token.length > 0 ? token : null;
  }

  return null;
}
