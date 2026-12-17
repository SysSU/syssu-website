const SITE_SETTINGS_FIELDS = `  brandLabel,
  headerStatusText,
  primaryCtaLabel,
  primaryCtaUrl,
  linkedinUrl,
  githubUrl,
  heroEyebrow,
  heroHeadline,
  heroBio,
  profileName,
  profileSpecBadge,
  profileRoleLabel,
  profileLocationLabel,
  portraitImage{
    alt,
    asset,
    crop,
    hotspot
  },
  heroMetrics[]{
    label,
    value,
    emphasized
  },
  coreTooling,
  approachHeading,
  approachParagraphs,
  workflowImage{
    alt,
    asset,
    crop,
    hotspot
  },
  contactLocationLabel,
  contactChannels[]{
    label,
    value,
    href,
    external
  },
  footerName,
  footerLocation,
  footerExperienceLabel`;

export const SITE_SETTINGS_QUERY = `*[_type == "siteSettings" && _id == "siteSettings"][0]{
${SITE_SETTINGS_FIELDS}
}`;

const PORTFOLIO_SITE_SETTINGS_QUERY = `*[_type == "siteSettings" && _id == "siteSettings"][0]{
${SITE_SETTINGS_FIELDS},
  resumePhone
}`;

export const CAPABILITIES_QUERY = `*[_type == "capability"] | order(order asc, index asc){
  index,
  category,
  focus,
  title,
  scope
}`;

export const PROJECTS_QUERY = `*[_type == "project"] | order(order asc, repoLabel asc){
  indexLabel,
  repoLabel,
  title,
  summary,
  highlights,
  attribution,
  tags,
  repoUrl,
  fullWidthOnDesktop
}`;

export const EXPERIENCE_QUERY = `*[_type == "experience"] | order(order asc){
  company,
  period,
  isCurrent,
  primaryRole,
  secondaryRole,
  highlights
}`;

export const PORTFOLIO_QUERY = `{
  "siteSettings": ${PORTFOLIO_SITE_SETTINGS_QUERY},
  "capabilities": ${CAPABILITIES_QUERY},
  "projects": ${PROJECTS_QUERY},
  "experience": ${EXPERIENCE_QUERY}
}`;

export const ALL_POSTS_QUERY = `*[_type == "post" && defined(slug.current)] | order(publishedAt desc){
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  updatedAt,
  excerpt,
  tags,
  featured,
  coverImage{
    alt,
    caption,
    asset,
    crop,
    hotspot
  },
  body
}`;

export const POST_BY_SLUG_QUERY = `*[_type == "post" && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  updatedAt,
  excerpt,
  tags,
  featured,
  coverImage{
    alt,
    caption,
    asset,
    crop,
    hotspot
  },
  body
}`;

export const ALL_POST_SLUGS_QUERY = `*[_type == "post" && defined(slug.current)].slug.current`;
