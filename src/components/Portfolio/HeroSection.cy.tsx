import HeroSection from './HeroSection';
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from '@data/portfolio';

describe('<HeroSection />', () => {
  it('renders headline, metrics, portrait metadata, and external links', () => {
    cy.mount(<HeroSection />);

    cy.get('h1').should(
      'contain.text',
      'Test automation. Quality leadership. AI-assisted QA.'
    );
    cy.contains('14+ Years').should('be.visible');
    cy.contains('Redding, CA').should('be.visible');
    cy.contains('Remote & Local').should('be.visible');
    cy.contains('SPEC: 14+ YRS').should('be.visible');

    cy.contains('a', 'Discuss a Role').should(
      'have.attr',
      'href',
      CONTACT_EMAIL
    );
    cy.contains('a', 'LinkedIn')
      .should('have.attr', 'href', LINKEDIN_URL)
      .and('have.attr', 'target', '_blank')
      .and('have.attr', 'rel', 'noopener noreferrer');
    cy.contains('a', 'GitHub')
      .should('have.attr', 'href', GITHUB_URL)
      .and('have.attr', 'target', '_blank')
      .and('have.attr', 'rel', 'noopener noreferrer');
  });

  it('invokes the export handler when Export as Resume is clicked', () => {
    const onExportResume = cy.stub().as('exportResume');
    cy.mount(<HeroSection onExportResume={onExportResume} />);

    cy.contains('button', 'Export as Resume').click();
    cy.get('@exportResume').should('have.been.calledOnce');
  });

  it('shows a loading state while resume PDF generation is in progress', () => {
    let resolveExport: (() => void) | undefined;
    const onExportResume = cy.stub().callsFake(
      () =>
        new Promise<void>((resolve) => {
          resolveExport = resolve;
        })
    );

    cy.mount(<HeroSection onExportResume={onExportResume} />);

    cy.contains('button', 'Export as Resume').click();
    cy.contains('button', 'Generating PDF...')
      .should('be.disabled')
      .and('have.attr', 'aria-busy', 'true');

    cy.then(() => {
      resolveExport?.();
    });

    cy.contains('button', 'Export as Resume')
      .should('not.be.disabled')
      .and('have.attr', 'aria-busy', 'false');
  });

  it('displays an accessible alert when resume PDF export fails', () => {
    const onExportResume = cy.stub().rejects(new Error('Export failed'));
    cy.mount(<HeroSection onExportResume={onExportResume} />);

    cy.contains('button', 'Export as Resume').click();
    cy.get('[role="alert"]')
      .should('be.visible')
      .and('contain.text', 'Unable to generate the resume PDF right now.');
    cy.contains('button', 'Export as Resume').should('not.be.disabled');
  });

  it('shows mobile quick-jump section links without overflow at narrow mobile and tablet widths', () => {
    cy.viewport(320, 844);
    cy.mount(<HeroSection />);

    cy.get('nav[aria-label="Section navigation"]').should('be.visible');
    cy.get('nav[aria-label="Section navigation"] a')
      .should('have.length', 6)
      .each(($link) => {
        const element = $link[0];
        expect(element.scrollWidth).to.be.at.most(element.clientWidth);
        expect(element.getBoundingClientRect().height).to.be.at.least(24);
      });

    cy.viewport(768, 1024);
    cy.get('nav[aria-label="Section navigation"]').should('be.visible');
  });
});
