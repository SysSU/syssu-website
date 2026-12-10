import type { ReactNode } from 'react';
import type { SiteSettings } from '@data/portfolio';
import BackToTopButton from '@/components/Portfolio/BackToTopButton';
import SiteFooter from '@/components/Portfolio/SiteFooter';
import SiteHeader from '@/components/Portfolio/SiteHeader';

interface RootLayoutProps {
  children: ReactNode;
  siteSettings?: SiteSettings;
}

export default function RootLayout({
  children,
  siteSettings,
}: RootLayoutProps) {
  return (
    <div
      id="top"
      className="min-h-screen flex flex-col bg-surface text-on-surface"
    >
      <SiteHeader siteSettings={siteSettings} />
      <main className="flex-1">{children}</main>
      <SiteFooter siteSettings={siteSettings} />
      <BackToTopButton />
    </div>
  );
}
