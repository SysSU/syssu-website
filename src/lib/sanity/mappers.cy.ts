import {
  CAPABILITIES,
  DEFAULT_PORTFOLIO_DATA,
  DEFAULT_SITE_SETTINGS,
  EXPERIENCE,
  PROJECTS,
} from '@data/portfolio';
import { PORTFOLIO_QUERY, SITE_SETTINGS_QUERY } from './queries';
import {
  buildCapabilityTabs,
  estimateReadingTimeMinutes,
  formatPostDate,
  isSafeHref,
  mapBlogPostSummary,
  mapCapabilities,
  mapExperience,
  mapPortfolioData,
  mapProjects,
  mapSiteSettings,
} from './mappers';

describe('Sanity data mappers and fallbacks', () => {
  it('falls back to static portfolio defaults when Sanity data is missing or empty', () => {
    expect(mapSiteSettings(null)).to.deep.equal(DEFAULT_SITE_SETTINGS);
    expect(mapCapabilities([])).to.deep.equal(CAPABILITIES);
    expect(mapProjects([])).to.deep.equal(PROJECTS);
    expect(mapExperience([])).to.deep.equal(EXPERIENCE);
    expect(mapPortfolioData({})).to.deep.equal(DEFAULT_PORTFOLIO_DATA);
  });

  it('merges partial siteSettings overrides while preserving defaults', () => {
    const mapped = mapSiteSettings({
      heroHeadline: 'Dynamic QA Headline',
      headerStatusText: '  AVAILABLE FOR CONSULTING  ',
      coreTooling: ['Playwright', '  ', 'k6'],
      portraitImage: {
        alt: 'Updated portrait alt',
        asset: { url: 'https://cdn.sanity.io/images/demo/prod/portrait.jpg' },
      },
    });

    expect(mapped.heroHeadline).to.equal('Dynamic QA Headline');
    expect(mapped.headerStatusText).to.equal('AVAILABLE FOR CONSULTING');
    expect(mapped.coreTooling).to.deep.equal(['Playwright', 'k6']);
    expect(mapped.portraitImageUrl).to.equal(
      'https://cdn.sanity.io/images/demo/prod/portrait.jpg'
    );
    expect(mapped.portraitImageAlt).to.equal('Updated portrait alt');
    expect(mapped.brandLabel).to.equal(DEFAULT_SITE_SETTINGS.brandLabel);
  });

  it('filters invalid capability categories and computes padded tab counts', () => {
    const mapped = mapCapabilities([
      {
        index: '01',
        category: 'automation',
        focus: 'E2E',
        title: 'Browser Automation',
        scope: 'Playwright suites',
      },
      {
        index: '02',
        category: 'invalid-category',
        focus: 'SKIP',
        title: 'Ignored',
        scope: 'Should not appear',
      },
    ]);

    expect(mapped).to.have.length(1);
    expect(mapped[0].title).to.equal('Browser Automation');

    const tabs = buildCapabilityTabs(12);
    expect(tabs[0].label).to.equal('All (12)');
    expect(buildCapabilityTabs(3)[0].label).to.equal('All (03)');
  });

  it('maps blog posts, calculates reading time, formats UTC dates, and validates links', () => {
    const longText = Array.from({ length: 450 }, () => 'playwright').join(' ');
    const post = mapBlogPostSummary({
      _id: 'post-1',
      title: 'Deterministic Playwright Suites',
      slug: { current: 'deterministic-playwright-suites' },
      publishedAt: '2026-03-15T12:00:00Z',
      excerpt: 'Keeping browser tests reliable in CI.',
      tags: ['Playwright', 'CI'],
      featured: true,
      body: [
        {
          _type: 'block',
          _key: 'b1',
          children: [{ _type: 'span', _key: 's1', text: longText }],
        },
      ],
    });

    expect(post).to.not.equal(null);
    expect(post?.slug).to.equal('deterministic-playwright-suites');
    expect(post?.readingTimeMinutes).to.equal(3);
    expect(post?.featured).to.equal(true);
    expect(estimateReadingTimeMinutes([])).to.equal(1);
    expect(formatPostDate('2026-03-15T12:00:00Z')).to.equal('MAR 15, 2026');

    expect(
      mapBlogPostSummary({
        _id: 'post-null-slug',
        title: 'Draft Without Slug',
        slug: null,
        publishedAt: '2026-03-15T12:00:00Z',
      })
    ).to.equal(null);

    expect(isSafeHref('https://syssu.com')).to.equal(true);
    expect(isSafeHref('mailto:sel@syssu.com')).to.equal(true);
    expect(isSafeHref('/blog')).to.equal(true);
    expect(isSafeHref('//evil.com')).to.equal(false);
    expect(isSafeHref('//evil.com/path')).to.equal(false);
    expect(isSafeHref('data:text/html,unsafe')).to.equal(false);
  });

  it('rejects projects with empty or unsafe repo URLs and unsafe contact channels', () => {
    const unsafeHref = ['java', 'script:alert(1)'].join('');
    const mappedProjects = mapProjects([
      {
        indexLabel: '01 // VALID',
        repoLabel: 'REPO 01',
        title: 'Valid Repo',
        summary: 'Valid project entry.',
        repoUrl: 'https://github.com/SysSU/valid-repo',
      },
      {
        indexLabel: '02 // EMPTY',
        repoLabel: 'REPO 02',
        title: 'Empty Repo URL',
        summary: 'Missing URL.',
        repoUrl: '   ',
      },
      {
        indexLabel: '03 // UNSAFE',
        repoLabel: 'REPO 03',
        title: 'Unsafe Repo URL',
        summary: 'Unsafe protocol.',
        repoUrl: unsafeHref,
      },
    ]);

    expect(mappedProjects).to.have.length(1);
    expect(mappedProjects[0].title).to.equal('Valid Repo');

    const mappedSettings = mapSiteSettings({
      contactChannels: [
        {
          label: 'Email',
          value: 'sel@syssu.com',
          href: 'mailto:sel@syssu.com',
          external: false,
        },
        {
          label: 'Unsafe',
          value: 'Bad Link',
          href: unsafeHref,
          external: true,
        },
      ],
    });

    expect(mappedSettings.contactChannels).to.have.length(1);
    expect(mappedSettings.contactChannels[0].label).to.equal('Email');
  });

  it('normalizes resumePhone across valid, padded, missing, empty, and whitespace values', () => {
    expect(DEFAULT_SITE_SETTINGS.resumePhone).to.equal(null);
    expect(mapSiteSettings({}).resumePhone).to.equal(null);
    expect(mapSiteSettings({ resumePhone: null }).resumePhone).to.equal(null);
    expect(mapSiteSettings({ resumePhone: '' }).resumePhone).to.equal(null);
    expect(mapSiteSettings({ resumePhone: '   ' }).resumePhone).to.equal(null);
    expect(
      mapSiteSettings({ resumePhone: '  +1 (530) 555-0199  ' }).resumePhone
    ).to.equal('+1 (530) 555-0199');
    expect(PORTFOLIO_QUERY).to.include('resumePhone');
    expect(SITE_SETTINGS_QUERY).to.not.include('resumePhone');
  });
});
