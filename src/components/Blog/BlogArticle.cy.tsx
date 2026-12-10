import type { BlogPost } from '@/lib/sanity/types';
import BlogArticle from './BlogArticle';

const SAMPLE_ARTICLE: BlogPost = {
  id: 'post-1',
  title: 'Structured Context for Agentic QA',
  slug: 'structured-context-agentic-qa',
  publishedAt: '2026-05-01T00:00:00Z',
  updatedAt: '2026-05-04T00:00:00Z',
  excerpt: 'Documenting integration rules so automated tests stay grounded.',
  tags: ['AI QA', 'Playwright'],
  featured: true,
  coverImage: null,
  readingTimeMinutes: 5,
  body: [
    {
      _type: 'block',
      _key: 'h2-1',
      style: 'h2',
      children: [{ _type: 'span', _key: 's1', text: 'Why Context Matters' }],
    },
    {
      _type: 'block',
      _key: 'p-1',
      style: 'normal',
      children: [
        { _type: 'span', _key: 's2', text: 'Check the ' },
        {
          _type: 'span',
          _key: 's3',
          text: 'Playwright docs',
          marks: ['link-1'],
        },
        { _type: 'span', _key: 's4', text: ' before writing selectors, or ' },
        {
          _type: 'span',
          _key: 's5',
          text: 'email me',
          marks: ['link-2'],
        },
        { _type: 'span', _key: 's6', text: ' with feedback.' },
      ],
      markDefs: [
        {
          _key: 'link-1',
          _type: 'link',
          href: 'https://playwright.dev',
        },
        {
          _key: 'link-2',
          _type: 'link',
          href: 'mailto:sel@syssu.com',
        },
      ],
    },
    {
      _type: 'codeBlock',
      _key: 'code-1',
      language: 'typescript',
      filename: 'tests/smoke.spec.ts',
      code: 'expect(status).toBe(200);',
    },
  ],
};

describe('<BlogArticle />', () => {
  it('renders article metadata, Portable Text blocks, code blocks, and back navigation', () => {
    cy.mount(<BlogArticle post={SAMPLE_ARTICLE} />);

    cy.get('h1').should('contain.text', 'Structured Context for Agentic QA');
    cy.contains('PUBLISHED // MAY 01, 2026').should('be.visible');
    cy.contains('UPDATED // MAY 04, 2026').should('be.visible');
    cy.contains('5 MIN READ').should('be.visible');

    cy.contains('h2', 'Why Context Matters').should('be.visible');
    cy.contains('a', 'Playwright docs')
      .should('have.attr', 'href', 'https://playwright.dev')
      .and('have.attr', 'target', '_blank')
      .and('have.attr', 'rel', 'noopener noreferrer');

    cy.contains('a', 'email me')
      .should('have.attr', 'href', 'mailto:sel@syssu.com')
      .then(($link) => {
        expect($link).to.not.have.attr('target');
        expect($link).to.not.have.attr('rel');
      });

    cy.contains('tests/smoke.spec.ts').should('be.visible');
    cy.contains('TYPESCRIPT').should('be.visible');
    cy.contains('code', 'expect(status).toBe(200);').should('be.visible');

    cy.contains('a', 'Back to Blog').should('have.attr', 'href', '/blog');
    cy.contains('a', 'All Articles').should('have.attr', 'href', '/blog');
  });
});
