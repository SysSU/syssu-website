import type { PortableTextBlock } from '@portabletext/react';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';

export interface SanityImageWithMeta {
  readonly _type?: 'image';
  readonly asset?: {
    readonly _ref?: string;
    readonly _id?: string;
    readonly _type?: string;
    readonly url?: string;
  };
  readonly crop?: {
    readonly top?: number;
    readonly bottom?: number;
    readonly left?: number;
    readonly right?: number;
  };
  readonly hotspot?: {
    readonly x?: number;
    readonly y?: number;
    readonly height?: number;
    readonly width?: number;
  };
  readonly alt?: string;
  readonly caption?: string;
}

export interface SanityInlineImageBlock extends SanityImageWithMeta {
  readonly _type: 'image';
  readonly _key?: string;
}

export interface SanityCodeBlock {
  readonly _type: 'codeBlock';
  readonly _key?: string;
  readonly language?: string;
  readonly filename?: string;
  readonly code?: string;
}

export type BlogBodyBlock =
  | PortableTextBlock
  | SanityInlineImageBlock
  | SanityCodeBlock;

export interface RawSanitySiteSettings {
  readonly brandLabel?: string;
  readonly headerStatusText?: string;
  readonly primaryCtaLabel?: string;
  readonly primaryCtaUrl?: string;
  readonly linkedinUrl?: string;
  readonly githubUrl?: string;
  readonly heroEyebrow?: string;
  readonly heroHeadline?: string;
  readonly heroBio?: string;
  readonly profileName?: string;
  readonly profileSpecBadge?: string;
  readonly profileRoleLabel?: string;
  readonly profileLocationLabel?: string;
  readonly portraitImage?: SanityImageWithMeta | null;
  readonly heroMetrics?: ReadonlyArray<{
    readonly label?: string;
    readonly value?: string;
    readonly emphasized?: boolean;
  }>;
  readonly coreTooling?: readonly string[];
  readonly approachHeading?: string;
  readonly approachParagraphs?: readonly string[];
  readonly workflowImage?: SanityImageWithMeta | null;
  readonly contactLocationLabel?: string;
  readonly contactChannels?: ReadonlyArray<{
    readonly label?: string;
    readonly value?: string;
    readonly href?: string;
    readonly external?: boolean;
  }>;
  readonly resumePhone?: string | null;
  readonly footerName?: string;
  readonly footerLocation?: string;
  readonly footerExperienceLabel?: string;
}

export interface RawSanityCapability {
  readonly index?: string;
  readonly category?: string;
  readonly focus?: string;
  readonly title?: string;
  readonly scope?: string;
}

export interface RawSanityProject {
  readonly indexLabel?: string;
  readonly repoLabel?: string;
  readonly title?: string;
  readonly summary?: string;
  readonly highlights?: readonly string[];
  readonly attribution?: string;
  readonly tags?: readonly string[];
  readonly repoUrl?: string;
  readonly fullWidthOnDesktop?: boolean;
}

export interface RawSanityExperience {
  readonly company?: string;
  readonly period?: string;
  readonly isCurrent?: boolean;
  readonly primaryRole?: string;
  readonly secondaryRole?: string;
  readonly highlights?: readonly string[];
}

export interface RawSanityPost {
  readonly _id?: string;
  readonly title?: string;
  readonly slug?: string | { readonly current?: string | null } | null;
  readonly publishedAt?: string;
  readonly updatedAt?: string;
  readonly excerpt?: string;
  readonly tags?: readonly string[];
  readonly featured?: boolean;
  readonly coverImage?: SanityImageWithMeta | null;
  readonly body?: readonly BlogBodyBlock[];
}

export interface BlogCoverImage {
  readonly url: string;
  readonly alt: string;
  readonly caption: string | null;
}

export interface BlogPostSummary {
  readonly id: string;
  readonly title: string;
  readonly slug: string;
  readonly publishedAt: string;
  readonly updatedAt: string | null;
  readonly excerpt: string;
  readonly tags: readonly string[];
  readonly featured: boolean;
  readonly coverImage: BlogCoverImage | null;
  readonly readingTimeMinutes: number;
}

export interface BlogPost extends BlogPostSummary {
  readonly body: readonly BlogBodyBlock[];
}

export type SanityImageInput = SanityImageSource | SanityImageWithMeta;
