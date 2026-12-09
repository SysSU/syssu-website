import Head from 'next/head';
import '@/globals.css';
import type { AppProps } from 'next/app';
import type { SiteSettings } from '@data/portfolio';
import DefaultLayout from '@/components/layouts/default';

interface PagePropsWithSiteSettings {
  readonly siteSettings?: SiteSettings;
}

export default function App({ Component, pageProps }: AppProps) {
  const { siteSettings } = pageProps as PagePropsWithSiteSettings;

  return (
    <DefaultLayout siteSettings={siteSettings}>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>
          Vernon (Seldon) Stone — Senior QA Automation Engineer &amp; QA Lead |
          syssu.com
        </title>
        <meta
          name="description"
          content="Portfolio of Vernon (Seldon) Stone, Senior QA Automation Engineer and QA Lead with 14+ years of experience in test automation, test strategy, quality leadership, and AI-assisted QA."
        />
        <meta name="author" content="Vernon (Seldon) Stone" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="shortcut icon" href="/favicon.ico" />
      </Head>
      <Component {...pageProps} />
    </DefaultLayout>
  );
}
