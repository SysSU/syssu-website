import type { ReactNode } from 'react';
import BackToTopButton from '../../Portfolio/BackToTopButton';
import SiteFooter from '../../Portfolio/SiteFooter';
import SiteHeader from '../../Portfolio/SiteHeader';

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <div
      id="top"
      className="min-h-screen flex flex-col bg-surface text-on-surface"
    >
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <BackToTopButton />
    </div>
  );
}
