import { DEFAULT_SITE_SETTINGS, type SiteSettings } from '@data/portfolio';

interface SiteFooterProps {
  siteSettings?: SiteSettings;
}

export default function SiteFooter({
  siteSettings = DEFAULT_SITE_SETTINGS,
}: SiteFooterProps) {
  return (
    <footer className="w-full bg-surface-container-lowest">
      <div className="max-w-[1200px] mx-auto px-page-margin-mobile lg:px-page-margin py-lg grid grid-cols-2 lg:grid-cols-4 print:grid-cols-4 gap-md">
        <span className="font-label text-label-sm uppercase text-on-surface">
          {siteSettings.brandLabel}
        </span>
        <span className="hidden lg:inline-block print:inline-block font-label text-label-sm uppercase text-on-surface-variant">
          {siteSettings.footerName}
        </span>
        <span className="hidden lg:inline-block print:inline-block font-label text-label-sm uppercase text-on-surface-variant">
          {siteSettings.footerLocation}
        </span>
        <span className="font-label text-label-sm uppercase text-on-surface-variant text-right tabular-nums">
          {siteSettings.footerExperienceLabel}
        </span>
      </div>
    </footer>
  );
}
