import {
  PortableText,
  type PortableTextComponents,
  type PortableTextMarkComponentProps,
  type PortableTextTypeComponentProps,
} from '@portabletext/react';
import Image from 'next/image';
import Link from 'next/link';
import { resolveSanityImageUrl } from '@/lib/sanity/image';
import { isSafeHref } from '@/lib/sanity/mappers';
import type {
  BlogBodyBlock,
  SanityCodeBlock,
  SanityImageWithMeta,
} from '@/lib/sanity/types';

interface PortableTextRendererProps {
  value: readonly BlogBodyBlock[];
}

interface LinkMarkValue {
  readonly _type: 'link';
  readonly href?: string;
}

const INLINE_IMAGE_WIDTH = 1200;
const INLINE_IMAGE_HEIGHT = 675;

function CodeBlockView({
  value,
}: PortableTextTypeComponentProps<SanityCodeBlock>) {
  const code = value.code ?? '';
  const language =
    typeof value.language === 'string' && value.language.trim().length > 0
      ? value.language.trim().toUpperCase()
      : 'TEXT';
  const filename =
    typeof value.filename === 'string' && value.filename.trim().length > 0
      ? value.filename.trim()
      : 'CODE SNIPPET';

  return (
    <figure className="my-lg border border-outline bg-surface-container">
      <figcaption className="flex items-center justify-between gap-sm px-md py-sm border-b border-outline-variant bg-surface-container-lowest">
        <span className="font-label text-label-sm uppercase text-on-surface-variant">
          {filename}
        </span>
        <span className="font-label text-label-sm uppercase text-accent">
          {language}
        </span>
      </figcaption>
      <pre className="p-md overflow-x-auto bg-surface-container-lowest font-label text-label-lg tracking-normal text-on-surface leading-relaxed">
        <code>{code}</code>
      </pre>
    </figure>
  );
}

function ImageBlockView({
  value,
}: PortableTextTypeComponentProps<SanityImageWithMeta>) {
  const url = resolveSanityImageUrl(value, INLINE_IMAGE_WIDTH);
  if (url === null) {
    return null;
  }

  const alt =
    typeof value.alt === 'string' && value.alt.trim().length > 0
      ? value.alt.trim()
      : 'Article illustration';
  const caption =
    typeof value.caption === 'string' && value.caption.trim().length > 0
      ? value.caption.trim()
      : null;

  return (
    <figure className="my-lg border border-outline bg-surface-container">
      <div className="relative w-full overflow-hidden bg-surface-container-low">
        <Image
          src={url}
          alt={alt}
          width={INLINE_IMAGE_WIDTH}
          height={INLINE_IMAGE_HEIGHT}
          className="w-full h-auto object-cover"
        />
      </div>
      {caption !== null && (
        <figcaption className="px-md py-sm border-t border-outline-variant bg-surface-container-lowest font-label text-label-sm uppercase text-on-surface-variant">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function LinkMarkView({
  value,
  children,
}: PortableTextMarkComponentProps<LinkMarkValue>) {
  const href = value?.href;
  if (!isSafeHref(href)) {
    return <span>{children}</span>;
  }

  const linkClass =
    'text-accent underline underline-offset-4 decoration-accent/60 hover:text-on-surface hover:decoration-accent transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

  if (href.startsWith('/')) {
    return (
      <Link href={href} className={linkClass}>
        {children}
      </Link>
    );
  }

  const isSameWindowLink =
    href.startsWith('#') || href.toLowerCase().startsWith('mailto:');

  return (
    <a
      href={href}
      target={isSameWindowLink ? undefined : '_blank'}
      rel={isSameWindowLink ? undefined : 'noopener noreferrer'}
      className={linkClass}
    >
      {children}
    </a>
  );
}

const PORTABLE_TEXT_COMPONENTS: PortableTextComponents = {
  types: {
    codeBlock: CodeBlockView,
    image: ImageBlockView,
  },
  block: {
    h2: ({ children }) => (
      <h2 className="font-headline text-headline-lg-mobile lg:text-headline-md text-on-surface mt-xl mb-md">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-title text-title-md text-on-surface mt-lg mb-sm">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="font-label text-label-lg uppercase text-accent mt-lg mb-sm">
        {children}
      </h4>
    ),
    normal: ({ children }) => (
      <p className="font-body text-body-md text-on-surface-variant text-pretty mb-md">
        {children}
      </p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 border-accent bg-surface-container-low px-lg py-md my-lg font-body text-body-md text-on-surface">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc pl-lg mb-md flex flex-col gap-xs font-body text-body-md text-on-surface-variant">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal pl-lg mb-md flex flex-col gap-xs font-body text-body-md text-on-surface-variant">
        {children}
      </ol>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-medium text-on-surface">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    code: ({ children }) => (
      <code className="px-xs py-0.5 bg-surface-container-high border border-outline-variant font-label text-label-sm tracking-normal text-accent">
        {children}
      </code>
    ),
    link: LinkMarkView,
  },
};

export default function PortableTextRenderer({
  value,
}: PortableTextRendererProps) {
  return (
    <div className="max-w-prose">
      <PortableText value={[...value]} components={PORTABLE_TEXT_COMPONENTS} />
    </div>
  );
}
