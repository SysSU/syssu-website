import type { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import BlogArticle from '@/components/Blog/BlogArticle';
import { ISR_REVALIDATE_SECONDS } from '@/lib/sanity/config';
import {
  getAllBlogPostSlugs,
  getBlogPostBySlug,
  getSiteSettings,
} from '@/lib/sanity/fetchers';
import type { BlogPost } from '@/lib/sanity/types';
import type { SiteSettings } from '@data/portfolio';

interface BlogPostPageProps {
  readonly post: BlogPost;
  readonly siteSettings: SiteSettings;
}

export default function BlogPostPage({ post }: BlogPostPageProps) {
  const pageTitle = `${post.title} — syssu.com`;

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        {post.excerpt.length > 0 && (
          <meta name="description" content={post.excerpt} />
        )}
        <meta property="og:type" content="article" />
        <meta property="og:title" content={pageTitle} />
        {post.excerpt.length > 0 && (
          <meta property="og:description" content={post.excerpt} />
        )}
        {post.coverImage !== null && (
          <meta property="og:image" content={post.coverImage.url} />
        )}
      </Head>
      <BlogArticle post={post} />
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const slugs = await getAllBlogPostSlugs();
  return {
    paths: slugs.map((slug) => ({ params: { slug } })),
    fallback: 'blocking',
  };
};

export const getStaticProps: GetStaticProps<BlogPostPageProps> = async (
  context
) => {
  const rawSlug = context.params?.slug;
  if (typeof rawSlug !== 'string' || rawSlug.trim().length === 0) {
    return { notFound: true };
  }

  const [post, siteSettings] = await Promise.all([
    getBlogPostBySlug(rawSlug),
    getSiteSettings(),
  ]);

  if (post === null) {
    return {
      notFound: true,
      revalidate: ISR_REVALIDATE_SECONDS,
    };
  }

  return {
    props: {
      post,
      siteSettings,
    },
    revalidate: ISR_REVALIDATE_SECONDS,
  };
};
