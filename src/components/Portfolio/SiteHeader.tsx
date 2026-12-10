import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  DEFAULT_SITE_SETTINGS,
  NAV_ITEMS,
  type SiteSettings,
} from '@data/portfolio';

interface SiteHeaderProps {
  siteSettings?: SiteSettings;
}

const NAV_LINK_CLASS = [
  'hidden lg:inline-flex items-center relative px-sm py-xs border border-transparent',
  'font-label text-label-sm uppercase text-on-surface-variant',
  'hover:text-on-surface hover:bg-surface-container hover:border-outline-variant',
  'transition-colors duration-state-change ease-state-change',
  "after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-px after:h-[2px]",
  'after:bg-accent after:scale-x-0 after:origin-left hover:after:scale-x-100',
  'after:transition-transform after:duration-state-change after:ease-state-change',
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
].join(' ');

export default function SiteHeader({
  siteSettings = DEFAULT_SITE_SETTINGS,
}: SiteHeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent): void {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  function closeMobileMenu(): void {
    setIsMobileMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-30 w-full border-b border-outline-variant bg-surface-container-lowest/90 backdrop-blur-sm print:hidden">
      <div className="max-w-[1200px] mx-auto px-page-margin-mobile lg:px-page-margin py-md flex items-center justify-between gap-sm lg:gap-lg">
        <div className="flex items-center gap-sm lg:gap-md">
          <Link
            href="/#top"
            onClick={closeMobileMenu}
            className="font-label text-label-lg uppercase text-on-surface tracking-wider hover:text-accent transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {siteSettings.brandLabel}
          </Link>
          <span
            className="w-2 h-2 bg-accent inline-block xl:hidden"
            aria-hidden="true"
          />
          <span
            className="hidden xl:inline-block h-3 w-px bg-outline-variant"
            aria-hidden="true"
          />
          <span className="hidden xl:inline-flex items-center gap-xs font-label text-label-sm uppercase text-on-surface-variant whitespace-nowrap">
            <span
              className="w-2 h-2 bg-accent inline-block shrink-0"
              aria-hidden="true"
            />
            <span>{siteSettings.headerStatusText}</span>
          </span>
        </div>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-xs shrink-0"
        >
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className={NAV_LINK_CLASS}>
              {item.desktopLabel}
            </Link>
          ))}
          <a
            href={siteSettings.primaryCtaUrl}
            className="ml-xs shrink-0 inline-flex items-center justify-center px-md py-sm bg-primary text-on-primary font-label text-label-lg uppercase rounded-sm transition-colors duration-state-change ease-state-change hover:bg-accent hover:text-on-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {siteSettings.primaryCtaLabel}
          </a>
          <button
            type="button"
            aria-label={
              isMobileMenuOpen
                ? 'Close navigation menu'
                : 'Open navigation menu'
            }
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => {
              setIsMobileMenuOpen((open) => !open);
            }}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 bg-surface-container text-on-surface border border-outline-variant rounded-sm transition-colors duration-state-change ease-state-change hover:bg-surface-container-high hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              {isMobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </nav>
      </div>

      {isMobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-outline-variant bg-surface-container-lowest"
        >
          <div className="max-w-[1200px] mx-auto px-page-margin-mobile py-md flex flex-col">
            <div className="flex items-center gap-xs pb-sm border-b border-outline font-label text-label-sm uppercase text-on-surface-variant">
              <span
                className="w-2 h-2 bg-accent inline-block shrink-0"
                aria-hidden="true"
              />
              <span>{siteSettings.headerStatusText}</span>
            </div>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMobileMenu}
                className="py-md border-b border-outline-variant flex items-center justify-between font-label text-label-lg uppercase text-on-surface hover:text-accent hover:bg-surface-container px-xs transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>{item.desktopLabel}</span>
                <span
                  className="material-symbols-outlined text-title-md text-accent"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
