import {
  CAPABILITIES,
  DEFAULT_SITE_SETTINGS,
  EXPERIENCE,
  PROJECTS,
  type CapabilityCategory,
  type CapabilityItem,
  type CapabilityTab,
  type ContactChannel,
  type ExperienceItem,
  type HeroMetric,
  type PortfolioData,
  type ProjectItem,
  type SiteSettings,
} from '@data/portfolio';
import { resolveSanityImageUrl } from './image';
import {
  isSafeHref,
  pickNonEmptyString,
  pickOptionalString,
  pickStringList,
} from './mapperUtils';
import type {
  RawSanityCapability,
  RawSanityExperience,
  RawSanityProject,
  RawSanitySiteSettings,
} from './types';

const PAD_TWO_DIGITS = 2;
const PORTRAIT_IMAGE_WIDTH = 960;
const WORKFLOW_IMAGE_WIDTH = 1200;

const VALID_CATEGORIES = new Set<CapabilityCategory>([
  'automation',
  'strategy',
  'leadership',
]);

function mapHeroMetrics(
  rawMetrics: RawSanitySiteSettings['heroMetrics']
): readonly HeroMetric[] {
  if (rawMetrics === undefined || rawMetrics.length === 0) {
    return DEFAULT_SITE_SETTINGS.heroMetrics;
  }

  const mapped = rawMetrics
    .filter(
      (item): item is { label: string; value: string; emphasized?: boolean } =>
        typeof item.label === 'string' &&
        item.label.trim().length > 0 &&
        typeof item.value === 'string' &&
        item.value.trim().length > 0
    )
    .map((item) => ({
      label: item.label.trim(),
      value: item.value.trim(),
      emphasized: item.emphasized === true,
    }));

  return mapped.length > 0 ? mapped : DEFAULT_SITE_SETTINGS.heroMetrics;
}

function mapContactChannels(
  rawChannels: RawSanitySiteSettings['contactChannels']
): readonly ContactChannel[] {
  if (rawChannels === undefined || rawChannels.length === 0) {
    return DEFAULT_SITE_SETTINGS.contactChannels;
  }

  const mapped = rawChannels
    .filter(
      (
        item
      ): item is {
        label: string;
        value: string;
        href: string;
        external?: boolean;
      } =>
        typeof item.label === 'string' &&
        item.label.trim().length > 0 &&
        typeof item.value === 'string' &&
        item.value.trim().length > 0 &&
        isSafeHref(item.href)
    )
    .map((item) => ({
      label: item.label.trim(),
      value: item.value.trim(),
      href: item.href.trim(),
      external: item.external === true,
    }));

  return mapped.length > 0 ? mapped : DEFAULT_SITE_SETTINGS.contactChannels;
}

export function mapSiteSettings(
  raw: RawSanitySiteSettings | null | undefined
): SiteSettings {
  if (raw === null || raw === undefined) {
    return DEFAULT_SITE_SETTINGS;
  }

  const defaults = DEFAULT_SITE_SETTINGS;
  return {
    brandLabel: pickNonEmptyString(raw.brandLabel, defaults.brandLabel),
    headerStatusText: pickNonEmptyString(
      raw.headerStatusText,
      defaults.headerStatusText
    ),
    primaryCtaLabel: pickNonEmptyString(
      raw.primaryCtaLabel,
      defaults.primaryCtaLabel
    ),
    primaryCtaUrl: pickNonEmptyString(
      raw.primaryCtaUrl,
      defaults.primaryCtaUrl
    ),
    linkedinUrl: pickNonEmptyString(raw.linkedinUrl, defaults.linkedinUrl),
    githubUrl: pickNonEmptyString(raw.githubUrl, defaults.githubUrl),
    heroEyebrow: pickNonEmptyString(raw.heroEyebrow, defaults.heroEyebrow),
    heroHeadline: pickNonEmptyString(raw.heroHeadline, defaults.heroHeadline),
    heroBio: pickNonEmptyString(raw.heroBio, defaults.heroBio),
    profileName: pickNonEmptyString(raw.profileName, defaults.profileName),
    profileSpecBadge: pickNonEmptyString(
      raw.profileSpecBadge,
      defaults.profileSpecBadge
    ),
    profileRoleLabel: pickNonEmptyString(
      raw.profileRoleLabel,
      defaults.profileRoleLabel
    ),
    profileLocationLabel: pickNonEmptyString(
      raw.profileLocationLabel,
      defaults.profileLocationLabel
    ),
    portraitImageUrl: resolveSanityImageUrl(
      raw.portraitImage,
      PORTRAIT_IMAGE_WIDTH
    ),
    portraitImageAlt: pickNonEmptyString(
      raw.portraitImage?.alt,
      defaults.portraitImageAlt
    ),
    heroMetrics: mapHeroMetrics(raw.heroMetrics),
    coreTooling: pickStringList(raw.coreTooling, defaults.coreTooling),
    approachHeading: pickNonEmptyString(
      raw.approachHeading,
      defaults.approachHeading
    ),
    approachParagraphs: pickStringList(
      raw.approachParagraphs,
      defaults.approachParagraphs
    ),
    workflowImageUrl: resolveSanityImageUrl(
      raw.workflowImage,
      WORKFLOW_IMAGE_WIDTH
    ),
    workflowImageAlt: pickNonEmptyString(
      raw.workflowImage?.alt,
      defaults.workflowImageAlt
    ),
    contactLocationLabel: pickNonEmptyString(
      raw.contactLocationLabel,
      defaults.contactLocationLabel
    ),
    contactChannels: mapContactChannels(raw.contactChannels),
    resumePhone: pickOptionalString(raw.resumePhone),
    footerName: pickNonEmptyString(raw.footerName, defaults.footerName),
    footerLocation: pickNonEmptyString(
      raw.footerLocation,
      defaults.footerLocation
    ),
    footerExperienceLabel: pickNonEmptyString(
      raw.footerExperienceLabel,
      defaults.footerExperienceLabel
    ),
  };
}

function isCapabilityCategory(
  value: string | undefined
): value is CapabilityCategory {
  return (
    value !== undefined && VALID_CATEGORIES.has(value as CapabilityCategory)
  );
}

function mapSingleCapability(item: RawSanityCapability): CapabilityItem | null {
  if (
    !isCapabilityCategory(item.category) ||
    typeof item.index !== 'string' ||
    typeof item.focus !== 'string' ||
    typeof item.title !== 'string' ||
    typeof item.scope !== 'string'
  ) {
    return null;
  }

  return {
    index: item.index.trim(),
    category: item.category,
    focus: item.focus.trim(),
    title: item.title.trim(),
    scope: item.scope.trim(),
  };
}

export function mapCapabilities(
  rawList: readonly RawSanityCapability[] | null | undefined
): readonly CapabilityItem[] {
  if (rawList === null || rawList === undefined || rawList.length === 0) {
    return CAPABILITIES;
  }

  const mapped = rawList
    .map(mapSingleCapability)
    .filter((item): item is CapabilityItem => item !== null);

  return mapped.length > 0 ? mapped : CAPABILITIES;
}

export function buildCapabilityTabs(count: number): readonly CapabilityTab[] {
  const paddedCount = String(count).padStart(PAD_TWO_DIGITS, '0');
  return [
    { id: 'tab-all', filter: 'all', label: `All (${paddedCount})` },
    { id: 'tab-automation', filter: 'automation', label: 'Automation' },
    { id: 'tab-strategy', filter: 'strategy', label: 'Strategy & AI' },
    { id: 'tab-leadership', filter: 'leadership', label: 'Leadership' },
  ];
}

function mapSingleProject(item: RawSanityProject): ProjectItem | null {
  if (
    typeof item.indexLabel !== 'string' ||
    typeof item.repoLabel !== 'string' ||
    typeof item.title !== 'string' ||
    typeof item.summary !== 'string' ||
    !isSafeHref(item.repoUrl)
  ) {
    return null;
  }

  const baseProject: ProjectItem = {
    indexLabel: item.indexLabel.trim(),
    repoLabel: item.repoLabel.trim(),
    title: item.title.trim(),
    summary: item.summary.trim(),
    highlights: pickStringList(item.highlights, []),
    tags: pickStringList(item.tags, []),
    repoUrl: item.repoUrl.trim(),
    fullWidthOnDesktop: item.fullWidthOnDesktop === true,
  };

  if (
    typeof item.attribution === 'string' &&
    item.attribution.trim().length > 0
  ) {
    return { ...baseProject, attribution: item.attribution.trim() };
  }

  return baseProject;
}

export function mapProjects(
  rawList: readonly RawSanityProject[] | null | undefined
): readonly ProjectItem[] {
  if (rawList === null || rawList === undefined || rawList.length === 0) {
    return PROJECTS;
  }

  const mapped = rawList
    .map(mapSingleProject)
    .filter((item): item is ProjectItem => item !== null);

  return mapped.length > 0 ? mapped : PROJECTS;
}

function mapSingleExperience(item: RawSanityExperience): ExperienceItem | null {
  if (
    typeof item.company !== 'string' ||
    typeof item.period !== 'string' ||
    typeof item.primaryRole !== 'string'
  ) {
    return null;
  }

  const baseEntry: ExperienceItem = {
    company: item.company.trim(),
    period: item.period.trim(),
    isCurrent: item.isCurrent === true,
    primaryRole: item.primaryRole.trim(),
    highlights: pickStringList(item.highlights, []),
  };

  if (
    typeof item.secondaryRole === 'string' &&
    item.secondaryRole.trim().length > 0
  ) {
    return { ...baseEntry, secondaryRole: item.secondaryRole.trim() };
  }

  return baseEntry;
}

export function mapExperience(
  rawList: readonly RawSanityExperience[] | null | undefined
): readonly ExperienceItem[] {
  if (rawList === null || rawList === undefined || rawList.length === 0) {
    return EXPERIENCE;
  }

  const mapped = rawList
    .map(mapSingleExperience)
    .filter((item): item is ExperienceItem => item !== null);

  return mapped.length > 0 ? mapped : EXPERIENCE;
}

export function mapPortfolioData(raw: {
  readonly siteSettings?: RawSanitySiteSettings | null;
  readonly capabilities?: readonly RawSanityCapability[] | null;
  readonly projects?: readonly RawSanityProject[] | null;
  readonly experience?: readonly RawSanityExperience[] | null;
}): PortfolioData {
  return {
    siteSettings: mapSiteSettings(raw.siteSettings),
    capabilities: mapCapabilities(raw.capabilities),
    projects: mapProjects(raw.projects),
    experience: mapExperience(raw.experience),
  };
}
