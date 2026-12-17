import type {
  CapabilityItem,
  ContactChannel,
  ExperienceItem,
  HeroMetric,
  PortfolioData,
  ProjectItem,
  SiteSettings,
} from '@data/portfolio';
import { isSafeHref, pickOptionalString } from '@/lib/sanity/mapperUtils';

export interface ResumeContactItem {
  readonly label: string;
  readonly displayValue: string;
  readonly href: string | null;
}

export interface ResumeProjectItem {
  readonly indexLabel: string;
  readonly title: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly attribution?: string;
  readonly tags: readonly string[];
  readonly repoUrl: string | null;
  readonly repoDisplay: string;
}

export interface ResumeExperienceItem {
  readonly company: string;
  readonly period: string;
  readonly isCurrent: boolean;
  readonly primaryRole: string;
  readonly secondaryRole?: string;
  readonly highlights: readonly string[];
}

export interface ResumeMetadata {
  readonly title: string;
  readonly author: string;
  readonly subject: string;
  readonly filename: string;
}

export interface ResumeViewModel {
  readonly displayName: string;
  readonly eyebrow: string;
  readonly headline: string;
  readonly summary: string;
  readonly locationLabel: string;
  readonly availabilityLabel: string;
  readonly experienceBadge: string;
  readonly websiteUrl: string | null;
  readonly websiteDisplay: string;
  readonly contacts: readonly ResumeContactItem[];
  readonly coreTooling: readonly string[];
  readonly capabilities: readonly CapabilityItem[];
  readonly experience: readonly ResumeExperienceItem[];
  readonly projects: readonly ResumeProjectItem[];
  readonly approachHeading: string;
  readonly approachParagraphs: readonly string[];
  readonly metadata: ResumeMetadata;
}

const UPPERCASE_WORDS_TO_KEEP = new Set([
  'US',
  'QA',
  'AI',
  'CA',
  'API',
  'SDET',
  'UI',
  'E2E',
  'CI',
  'CD',
]);

const DEFAULT_WEBSITE = {
  url: 'https://syssu.com',
  display: 'syssu.com',
} as const;

function isAllUpperCase(value: string): boolean {
  return value === value.toUpperCase() && value !== value.toLowerCase();
}

function formatWordToken(token: string): string {
  const leadingMatch = /^['’]+/.exec(token);
  const leading = leadingMatch?.[0] ?? '';
  const withoutLeading = token.slice(leading.length);
  const trailingMatch = /['’]+$/.exec(withoutLeading);
  const trailing = trailingMatch?.[0] ?? '';
  const core = withoutLeading.slice(0, withoutLeading.length - trailing.length);

  if (core.length === 0) {
    return token;
  }

  const upper = core.toUpperCase();
  if (UPPERCASE_WORDS_TO_KEEP.has(upper)) {
    return `${leading}${upper}${trailing}`;
  }

  const formatted = `${core.charAt(0).toUpperCase()}${core
    .slice(1)
    .toLowerCase()}`;
  return `${leading}${formatted}${trailing}`;
}

export function formatReadableLabel(value: string): string {
  const trimmed = value.trim();
  if (trimmed.length === 0 || !isAllUpperCase(trimmed)) {
    return trimmed;
  }

  const normalizedDashes = trimmed.replace(/\s*–\s*/g, ' – ');
  return normalizedDashes.replace(/[A-Za-z0-9'’]+/g, formatWordToken);
}

function stripUrlScheme(url: string): string {
  const withoutProtocol = url
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '');
  return withoutProtocol.endsWith('/')
    ? withoutProtocol.slice(0, -1)
    : withoutProtocol;
}

const DIALABLE_PHONE_PATTERN = /^\+?[\d\s().-]+$/;

export function toSafeTelHref(phone: string): string | null {
  const trimmed = phone.trim();
  if (!DIALABLE_PHONE_PATTERN.test(trimmed)) {
    return null;
  }

  const hasLeadingPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/\D/g, '');
  if (digits.length === 0) {
    return null;
  }

  return hasLeadingPlus ? `tel:+${digits}` : `tel:${digits}`;
}

export function toSafePdfHref(href: string): string | null {
  const trimmed = href.trim();
  if (
    trimmed.length === 0 ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('#') ||
    !isSafeHref(trimmed)
  ) {
    return null;
  }

  return trimmed;
}

function formatContactDisplayValue(
  channel: ContactChannel,
  safeHref: string | null
): string {
  const normalizedLabel = channel.label.trim().toLowerCase();
  if (normalizedLabel === 'email') {
    return channel.value.trim();
  }

  if (
    safeHref !== null &&
    (safeHref.startsWith('http://') || safeHref.startsWith('https://'))
  ) {
    return stripUrlScheme(safeHref);
  }

  return channel.value.trim();
}

function isValidDomainUrl(candidate: string): boolean {
  if (/\s/.test(candidate)) {
    return false;
  }

  try {
    const parsed = new URL(candidate);
    return (
      (parsed.protocol === 'https:' || parsed.protocol === 'http:') &&
      parsed.hostname.includes('.') &&
      !parsed.hostname.startsWith('.') &&
      !parsed.hostname.endsWith('.')
    );
  } catch {
    return false;
  }
}

function buildWebsiteInfo(brandLabel: string): {
  readonly url: string | null;
  readonly display: string;
} {
  const trimmed = brandLabel.trim();
  if (trimmed.length === 0) {
    return DEFAULT_WEBSITE;
  }

  const hasHttpScheme = /^https?:\/\//i.test(trimmed);
  const hasOtherScheme = !hasHttpScheme && /^[a-z][a-z0-9+.-]*:/i.test(trimmed);
  if (hasOtherScheme) {
    return DEFAULT_WEBSITE;
  }

  const candidate = hasHttpScheme ? trimmed : `https://${trimmed}`;
  if (!isValidDomainUrl(candidate)) {
    return { url: null, display: trimmed };
  }

  const display = stripUrlScheme(candidate).toLowerCase();
  const protocol = candidate.toLowerCase().startsWith('http://')
    ? 'http://'
    : 'https://';
  return {
    url: `${protocol}${display}`,
    display,
  };
}

function buildPhoneContact(
  resumePhone: string | null
): ResumeContactItem | null {
  const normalized = pickOptionalString(resumePhone);
  if (normalized === null) {
    return null;
  }

  return {
    label: 'Phone',
    displayValue: normalized,
    href: toSafeTelHref(normalized),
  };
}

function insertPhoneContact(
  contacts: readonly ResumeContactItem[],
  resumePhone: string | null
): ResumeContactItem[] {
  const phoneContact = buildPhoneContact(resumePhone);
  if (phoneContact === null) {
    return [...contacts];
  }

  const hasPhone = contacts.some(
    (item) => item.label.toLowerCase() === 'phone'
  );
  if (hasPhone) {
    return [...contacts];
  }

  const emailIndex = contacts.findIndex(
    (item) => item.label.toLowerCase() === 'email'
  );
  const insertIndex = emailIndex >= 0 ? emailIndex + 1 : 0;
  return [
    ...contacts.slice(0, insertIndex),
    phoneContact,
    ...contacts.slice(insertIndex),
  ];
}

function buildContacts(
  siteSettings: SiteSettings,
  website: { readonly url: string | null; readonly display: string }
): readonly ResumeContactItem[] {
  const mappedChannels: ResumeContactItem[] = siteSettings.contactChannels
    .map((channel) => {
      const safeHref = toSafePdfHref(channel.href);
      return {
        label: channel.label.trim(),
        displayValue: formatContactDisplayValue(channel, safeHref),
        href: safeHref,
      };
    })
    .filter((item) => item.label.length > 0 && item.displayValue.length > 0);

  const mapped = insertPhoneContact(mappedChannels, siteSettings.resumePhone);

  if (website.url !== null) {
    const hasWebsite = mapped.some(
      (item) =>
        item.displayValue.toLowerCase() === website.display.toLowerCase()
    );
    if (!hasWebsite) {
      mapped.push({
        label: 'Portfolio',
        displayValue: website.display,
        href: website.url,
      });
    }
  }

  return mapped;
}

function findMetricValue(
  metrics: readonly HeroMetric[],
  targetLabel: string
): string | null {
  const found = metrics.find(
    (metric) => metric.label.trim().toUpperCase() === targetLabel
  );
  if (found === undefined) {
    return null;
  }

  const trimmed = found.value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function mapExperienceItem(item: ExperienceItem): ResumeExperienceItem {
  return {
    company: item.company.trim(),
    period: formatReadableLabel(item.period),
    isCurrent: item.isCurrent === true,
    primaryRole: item.primaryRole.trim(),
    ...(item.secondaryRole !== undefined && item.secondaryRole.trim().length > 0
      ? { secondaryRole: item.secondaryRole.trim() }
      : {}),
    highlights: item.highlights
      .map((highlight) => highlight.trim())
      .filter((highlight) => highlight.length > 0),
  };
}

function formatRepoDisplay(url: string): string {
  const stripped = stripUrlScheme(url);
  if (stripped.toLowerCase().startsWith('github.com/')) {
    return stripped.slice('github.com/'.length);
  }

  return stripped;
}

function mapProjectItem(project: ProjectItem): ResumeProjectItem {
  const safeRepoUrl = toSafePdfHref(project.repoUrl);
  return {
    indexLabel: project.indexLabel.trim(),
    title: project.title.trim(),
    summary: project.summary.trim(),
    highlights: project.highlights
      .map((highlight) => highlight.trim())
      .filter((highlight) => highlight.length > 0),
    ...(project.attribution !== undefined &&
    project.attribution.trim().length > 0
      ? { attribution: project.attribution.trim() }
      : {}),
    tags: project.tags.map((tag) => tag.trim()).filter((tag) => tag.length > 0),
    repoUrl: safeRepoUrl,
    repoDisplay: safeRepoUrl !== null ? formatRepoDisplay(safeRepoUrl) : '',
  };
}

export function buildResumeFilename(displayName: string): string {
  const cleaned = displayName
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');

  if (cleaned.length === 0) {
    return 'Resume.pdf';
  }

  return `${cleaned}-Resume.pdf`;
}

export function buildResumeViewModel(
  portfolio: PortfolioData
): ResumeViewModel {
  const { siteSettings } = portfolio;
  const displayName = formatReadableLabel(siteSettings.profileName);
  const website = buildWebsiteInfo(siteSettings.brandLabel);
  const locationLabel =
    findMetricValue(siteSettings.heroMetrics, 'BASE') ??
    formatReadableLabel(siteSettings.profileLocationLabel);
  const availabilityLabel =
    findMetricValue(siteSettings.heroMetrics, 'ROLES') ??
    formatReadableLabel(siteSettings.contactLocationLabel);
  const experienceBadge =
    findMetricValue(siteSettings.heroMetrics, 'EXP') ??
    formatReadableLabel(siteSettings.footerExperienceLabel);

  return {
    displayName,
    eyebrow: siteSettings.heroEyebrow.trim(),
    headline: siteSettings.heroHeadline.trim(),
    summary: siteSettings.heroBio.trim(),
    locationLabel,
    availabilityLabel,
    experienceBadge,
    websiteUrl: website.url,
    websiteDisplay: website.display,
    contacts: buildContacts(siteSettings, website),
    coreTooling: siteSettings.coreTooling
      .map((tool) => tool.trim())
      .filter((tool) => tool.length > 0),
    capabilities: portfolio.capabilities,
    experience: portfolio.experience.map(mapExperienceItem),
    projects: portfolio.projects.map(mapProjectItem),
    approachHeading: siteSettings.approachHeading.trim(),
    approachParagraphs: siteSettings.approachParagraphs
      .map((paragraph) => paragraph.trim())
      .filter((paragraph) => paragraph.length > 0),
    metadata: {
      title: `${displayName} Resume`,
      author: displayName,
      subject: siteSettings.heroEyebrow.trim(),
      filename: buildResumeFilename(displayName),
    },
  };
}
