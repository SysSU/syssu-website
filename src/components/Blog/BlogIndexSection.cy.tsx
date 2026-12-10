import type { BlogPostSummary } from '@/lib/sanity/types';
import BlogIndexSection from './BlogIndexSection';

const SAMPLE_POSTS: readonly BlogPostSummary[] = [
  {
    id: 'post-1',
    title: 'Generating Playwright API Helpers from Swagger',
    slug: 'playwright-api-helpers',
    publishedAt: '2026-04-10T00:00:00Z',
    updatedAt: null,
    excerpt: 'Automating typed API clients for Playwright regression suites.',
    tags: ['Playwright', 'TypeScript'],
    featured: true,
    coverImage: null,
    readingTimeMinutes: 4,
  },
  {
    id: 'post-2',
    title: 'Verifying AI-Generated Test Cases Against Real App State',
    slug: 'verifying-ai-qa',
    publishedAt: '2026-03-22T00:00:00Z',
    updatedAt: null,
    excerpt: 'Why structured repository context must pair with verification.',
    tags: ['AI QA', 'Strategy'],
    featured: false,
    coverImage: null,
    readingTimeMinutes: 6,
  },
];

describe('<BlogIndexSection />', () => {
  it('renders an empty state without orphan tablist/tabpanel roles when no posts exist', () => {
    cy.mount(<BlogIndexSection posts={[]} />);

    cy.get('[data-testid="blog-empty-state"]').should('be.visible');
    cy.get('[role="tablist"]').should('not.exist');
    cy.get('[role="tabpanel"]').should('not.exist');
    cy.contains('STATUS // NO PUBLISHED ARTICLES YET').should('be.visible');
    cy.contains('a', 'Return to Portfolio').should('have.attr', 'href', '/');
  });

  it('renders posts and filters by tag with click and keyboard navigation', () => {
    cy.mount(<BlogIndexSection posts={SAMPLE_POSTS} />);

    cy.get('#blog-tab-all')
      .should('have.attr', 'aria-selected', 'true')
      .and('contain.text', 'All (02)');
    cy.get('article').should('have.length', 2);
    cy.contains('FEATURED').should('be.visible');
    cy.contains('APR 10, 2026').should('be.visible');
    cy.contains('4 MIN READ').should('be.visible');

    cy.get('#blog-tab-playwright').click();
    cy.get('#blog-tab-playwright').should('have.attr', 'aria-selected', 'true');
    cy.get('article').should('have.length', 1);
    cy.contains('Generating Playwright API Helpers from Swagger').should(
      'be.visible'
    );

    cy.get('#blog-tab-playwright').focus();
    cy.get('#blog-tab-playwright').type('{home}');
    cy.get('#blog-tab-all')
      .should('be.focused')
      .and('have.attr', 'aria-selected', 'true');
    cy.get('article').should('have.length', 2);
  });

  it('assigns unique tab IDs when distinct tags normalize to the same slug', () => {
    const collidingPosts: readonly BlogPostSummary[] = [
      { ...SAMPLE_POSTS[0], id: 'p-a', tags: ['AI/QA'] },
      { ...SAMPLE_POSTS[1], id: 'p-b', tags: ['AI QA'] },
    ];

    cy.mount(<BlogIndexSection posts={collidingPosts} />);

    cy.get('[role="tab"]').should('have.length', 3);
    cy.get('[role="tab"]').then(($tabs) => {
      const ids = Array.from($tabs, (tab) => tab.id);
      expect(new Set(ids).size).to.equal(ids.length);
    });
  });
});
