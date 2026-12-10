import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import {
  DEFAULT_PORTFOLIO_DATA,
  DEFAULT_SITE_SETTINGS,
  NAV_ITEMS,
  type PortfolioData,
  type SiteSettings,
} from '@data/portfolio';
import { openResumePdfInNewTab } from '@/lib/resume/exportResumePdf';
import profileImage from '@public/profileImage.jpg';

interface HeroSectionProps {
  onExportResume?: () => void | Promise<void>;
  portfolioData?: PortfolioData;
  siteSettings?: SiteSettings;
}

const SECONDARY_ACTION_CLASS =
  'inline-flex items-center justify-center px-md lg:px-lg py-md bg-surface-container text-on-surface border border-outline-variant font-label text-label-lg uppercase rounded-sm transition-colors duration-state-change ease-state-change hover:bg-surface-container-high hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

export default function HeroSection({
  onExportResume,
  portfolioData,
  siteSettings = DEFAULT_SITE_SETTINGS,
}: HeroSectionProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);
  const portraitSrc = siteSettings.portraitImageUrl ?? profileImage;

  async function handleExportClick(): Promise<void> {
    if (isExporting) {
      return;
    }

    setExportError(null);
    setIsExporting(true);

    try {
      if (onExportResume !== undefined) {
        await Promise.resolve(onExportResume());
      } else {
        const resolvedPortfolio: PortfolioData = portfolioData ?? {
          ...DEFAULT_PORTFOLIO_DATA,
          siteSettings,
        };
        await openResumePdfInNewTab(resolvedPortfolio);
      }
    } catch {
      setExportError(
        'Unable to generate the resume PDF right now. Please try again.'
      );
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <section className="w-full border-b border-outline-variant cosmic-grid-bg">
      <div className="max-w-[1200px] mx-auto px-page-margin-mobile lg:px-page-margin py-xl lg:py-2xl">
        <div className="flex flex-col lg:grid lg:grid-cols-12 print:grid print:grid-cols-12 gap-lg lg:gap-xl print:gap-md items-stretch">
          <div className="order-1 lg:order-2 print:order-2 lg:col-span-7 print:col-span-8 flex flex-col justify-between gap-lg lg:gap-xl print:gap-md">
            <div className="flex flex-col gap-sm lg:gap-md">
              <span className="inline-flex items-center gap-xs font-label text-label-sm uppercase text-accent">
                {siteSettings.heroEyebrow}
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
                {siteSettings.heroHeadline}
              </h1>
              <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">
                {siteSettings.heroBio}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-sm lg:gap-md order-2 lg:order-3 print:hidden">
              <a
                href={siteSettings.primaryCtaUrl}
                className="w-full sm:w-auto inline-flex items-center justify-center px-lg py-md bg-accent text-on-accent font-label text-label-lg uppercase rounded-sm transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {siteSettings.primaryCtaLabel}
              </a>
              <div className="grid grid-cols-2 sm:flex sm:items-center gap-sm lg:gap-md">
                <a
                  href={siteSettings.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={SECONDARY_ACTION_CLASS}
                >
                  LinkedIn
                </a>
                <a
                  href={siteSettings.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={SECONDARY_ACTION_CLASS}
                >
                  GitHub
                </a>
              </div>
              <button
                type="button"
                disabled={isExporting}
                aria-busy={isExporting}
                onClick={() => {
                  void handleExportClick();
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-sm px-md lg:px-lg py-md bg-surface-container text-on-surface border border-outline-variant font-label text-label-lg uppercase rounded-sm transition-colors duration-state-change ease-state-change hover:bg-surface-container-high hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <span
                  className="material-symbols-outlined text-title-md text-accent"
                  aria-hidden="true"
                >
                  description
                </span>
                <span>
                  {isExporting ? 'Generating PDF...' : 'Export as Resume'}
                </span>
              </button>
              {exportError !== null && (
                <p
                  role="alert"
                  className="w-full font-body text-body-md text-error"
                >
                  {exportError}
                </p>
              )}
            </div>

            <nav
              aria-label="Section navigation"
              className="flex flex-wrap items-center justify-between lg:hidden border-t border-b border-outline-variant py-xs gap-xs order-3 print:hidden"
            >
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="min-h-[36px] inline-flex items-center justify-center px-sm py-xs whitespace-nowrap font-label text-label-sm uppercase text-on-surface-variant hover:text-on-surface hover:bg-surface-container border border-transparent hover:border-outline-variant transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {item.mobileLabel}
                </Link>
              ))}
            </nav>

            <div className="grid grid-cols-3 border-t border-b border-outline-variant bg-surface-container-lowest/70 order-4 lg:order-2">
              {siteSettings.heroMetrics.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`py-md px-sm lg:px-md flex flex-col gap-xs min-w-0 ${
                    idx < siteSettings.heroMetrics.length - 1
                      ? 'border-r border-outline-variant'
                      : ''
                  }`}
                >
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    {metric.label}
                  </span>
                  <span
                    className={`font-title text-title-md ${
                      metric.emphasized === true
                        ? 'text-accent tabular-nums'
                        : 'text-on-surface'
                    }`}
                  >
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="order-2 lg:order-1 print:order-1 lg:col-span-5 print:col-span-4 bg-surface-container border border-outline flex flex-col justify-between">
            <div className="flex items-center justify-between gap-sm p-sm lg:p-md border-b border-outline-variant bg-surface-container-lowest">
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                {siteSettings.profileName}
              </span>
              <span className="font-label text-label-sm uppercase text-accent tabular-nums">
                {siteSettings.profileSpecBadge}
              </span>
            </div>

            <div className="aspect-square lg:aspect-auto lg:flex-1 print:aspect-square overflow-hidden relative">
              <Image
                src={portraitSrc}
                alt={siteSettings.portraitImageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover object-center"
              />
            </div>

            <div className="flex items-center justify-between gap-sm p-sm lg:p-md border-t border-outline-variant bg-surface-container-lowest">
              <span className="font-label text-label-sm uppercase text-on-surface">
                {siteSettings.profileRoleLabel}
              </span>
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                {siteSettings.profileLocationLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
