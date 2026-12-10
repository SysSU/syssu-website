import { DEFAULT_PORTFOLIO_DATA, type PortfolioData } from '@data/portfolio';
import {
  buildResumeFilename,
  buildResumeViewModel,
  formatReadableLabel,
} from './resumeData';

describe('resumeData utilities', () => {
  it('formats all-uppercase labels into readable title case while preserving acronyms and punctuation', () => {
    expect(formatReadableLabel('VERNON (SELDON) STONE')).to.equal(
      'Vernon (Seldon) Stone'
    );
    expect(formatReadableLabel('JULY 2024–DECEMBER 5, 2026')).to.equal(
      'July 2024 – December 5, 2026'
    );
    expect(formatReadableLabel('MAY 2020 – OCTOBER 2023')).to.equal(
      'May 2020 – October 2023'
    );
    expect(formatReadableLabel('JULY 2024-DECEMBER 2026')).to.equal(
      'July 2024-December 2026'
    );
    expect(formatReadableLabel('AI-ASSISTED QA')).to.equal('AI-Assisted QA');
    expect(formatReadableLabel('QA, SDET, & AI.')).to.equal('QA, SDET, & AI.');
    expect(formatReadableLabel('US QA AI TEAM')).to.equal('US QA AI Team');
    expect(formatReadableLabel('Vernon (Seldon) Stone')).to.equal(
      'Vernon (Seldon) Stone'
    );
  });

  it('builds sanitized PDF filenames with a non-duplicated fallback', () => {
    expect(buildResumeFilename('Vernon (Seldon) Stone')).to.equal(
      'Vernon-Seldon-Stone-Resume.pdf'
    );
    expect(buildResumeFilename('   ')).to.equal('Resume.pdf');
    expect(buildResumeFilename('!!!')).to.equal('Resume.pdf');
  });

  it('maps DEFAULT_PORTFOLIO_DATA into a structured resume view model', () => {
    const viewModel = buildResumeViewModel(DEFAULT_PORTFOLIO_DATA);

    expect(viewModel.displayName).to.equal('Vernon (Seldon) Stone');
    expect(viewModel.locationLabel).to.equal('Redding, CA');
    expect(viewModel.availabilityLabel).to.equal('Remote & Local');
    expect(viewModel.experienceBadge).to.equal('14+ Years');
    expect(viewModel.websiteUrl).to.equal('https://syssu.com');
    expect(viewModel.websiteDisplay).to.equal('syssu.com');
    expect(viewModel.metadata.filename).to.equal(
      'Vernon-Seldon-Stone-Resume.pdf'
    );

    expect(viewModel.contacts.map((item) => item.label)).to.deep.equal([
      'Email',
      'LinkedIn',
      'GitHub',
      'Portfolio',
    ]);
    expect(viewModel.contacts[0].displayValue).to.equal('sel@syssu.com');
    expect(viewModel.contacts[1].displayValue).to.equal(
      'linkedin.com/in/seldon-stone-b9836546'
    );
    expect(viewModel.contacts[2].displayValue).to.equal('github.com/SysSU');

    expect(viewModel.experience).to.have.length(
      DEFAULT_PORTFOLIO_DATA.experience.length
    );
    expect(viewModel.experience[0].period).to.equal(
      'July 2024 – December 5, 2026'
    );

    expect(viewModel.projects).to.have.length(
      DEFAULT_PORTFOLIO_DATA.projects.length
    );
    expect(viewModel.projects[0].repoDisplay).to.equal(
      'SysSU/swagger-to-playwright-api-helpers'
    );
    expect(viewModel.capabilities).to.have.length(
      DEFAULT_PORTFOLIO_DATA.capabilities.length
    );
    expect(viewModel.approachParagraphs).to.have.length(
      DEFAULT_PORTFOLIO_DATA.siteSettings.approachParagraphs.length
    );
  });

  it('falls back to site settings labels when hero metrics are absent and avoids duplicate website contacts', () => {
    const customPortfolio: PortfolioData = {
      ...DEFAULT_PORTFOLIO_DATA,
      siteSettings: {
        ...DEFAULT_PORTFOLIO_DATA.siteSettings,
        heroMetrics: [],
        contactChannels: [
          ...DEFAULT_PORTFOLIO_DATA.siteSettings.contactChannels,
          {
            label: 'Website',
            value: 'syssu.com',
            href: 'https://syssu.com',
            external: true,
          },
        ],
      },
    };

    const viewModel = buildResumeViewModel(customPortfolio);

    expect(viewModel.locationLabel).to.equal('Redding, California');
    expect(viewModel.availabilityLabel).to.equal('Remote & Redding, CA');
    expect(viewModel.experienceBadge).to.equal('14+ Years Experience');
    expect(
      viewModel.contacts.filter((item) => item.displayValue === 'syssu.com')
    ).to.have.length(1);
  });

  it('handles non-domain brand labels and strips unsafe or empty URLs', () => {
    const unsafeHref = ['java', 'script:alert(1)'].join('');
    const customPortfolio: PortfolioData = {
      ...DEFAULT_PORTFOLIO_DATA,
      siteSettings: {
        ...DEFAULT_PORTFOLIO_DATA.siteSettings,
        brandLabel: 'Syssu Portfolio',
        contactChannels: [
          {
            label: 'Email',
            value: 'sel@syssu.com',
            href: 'mailto:sel@syssu.com',
            external: false,
          },
          {
            label: 'Unsafe',
            value: 'Unsafe Link',
            href: unsafeHref,
            external: true,
          },
        ],
      },
      projects: [
        {
          ...DEFAULT_PORTFOLIO_DATA.projects[0],
          repoUrl: '',
        },
        {
          ...DEFAULT_PORTFOLIO_DATA.projects[1],
          repoUrl: unsafeHref,
        },
      ],
    };

    const viewModel = buildResumeViewModel(customPortfolio);

    expect(viewModel.websiteUrl).to.equal(null);
    expect(viewModel.websiteDisplay).to.equal('Syssu Portfolio');
    expect(viewModel.contacts.map((item) => item.label)).to.deep.equal([
      'Email',
      'Unsafe',
    ]);
    expect(viewModel.contacts[1].href).to.equal(null);
    expect(viewModel.projects[0].repoUrl).to.equal(null);
    expect(viewModel.projects[0].repoDisplay).to.equal('');
    expect(viewModel.projects[1].repoUrl).to.equal(null);
    expect(viewModel.projects[1].repoDisplay).to.equal('');
  });
});
