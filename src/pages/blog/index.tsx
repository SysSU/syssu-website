import type { GetStaticProps } from 'next';
import Head from 'next/head';
import BlogIndexSection from '@/components/Blog/BlogIndexSection';
import { ISR_REVALIDATE_SECONDS } from '@/lib/sanity/config';
import { getAllBlogPosts, getSiteSettings } from '@/lib/sanity/fetchers';
import type { BlogPostSummary } from '@/lib/sanity/types';
import type { SiteSettings } from '@data/portfolio';

interface BlogPageProps {
  readonly posts: readonly BlogPostSummary[];
  readonly siteSettings: SiteSettings;
}

export default function BlogIndexPage({ posts }: BlogPageProps) {
  return (
    <>
      <Head>
        <title>Engineering Blog — Vernon (Seldon) Stone | syssu.com</title>
        <meta
          name="description"
          content="Engineering articles and QA field reports on Playwright automation, test strategy, integration testing, and AI-assisted QA by Vernon (Seldon) Stone."
        />
        <meta
          property="og:title"
          content="Engineering Blog — Vernon (Seldon) Stone | syssu.com"
        />
        <meta
          property="og:description"
          content="Engineering articles and QA field reports on Playwright automation, test strategy, integration testing, and AI-assisted QA."
        />
        <meta property="og:type" content="website" />
      </Head>
      <BlogIndexSection posts={posts} />
    </>
  );
}

export const getStaticProps: GetStaticProps<BlogPageProps> = async () => {
  const [posts, siteSettings] = await Promise.all([
    getAllBlogPosts(),
    getSiteSettings(),
  ]);

  return {
    props: {
      posts,
      siteSettings,
    },
    revalidate: ISR_REVALIDATE_SECONDS,
  };
};
