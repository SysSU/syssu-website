import CapabilitiesSection from './CapabilitiesSection';

describe('<CapabilitiesSection />', () => {
  it('renders all five capabilities and tooling stack by default', () => {
    cy.mount(<CapabilitiesSection />);

    cy.get('#tab-all').should('have.attr', 'aria-selected', 'true');
    cy.get('#panel-capabilities').should(
      'have.attr',
      'aria-labelledby',
      'tab-all'
    );
    cy.get('[data-category]:visible').should('have.length', 5);
    cy.contains('Test Automation').should('be.visible');
    cy.contains('AI-Assisted QA').should('be.visible');
    cy.contains('CORE TOOLING & STACK').should('be.visible');
    cy.contains('Playwright').should('be.visible');
    cy.contains('Xray').should('be.visible');
  });

  it('filters capabilities when discipline tabs are clicked', () => {
    cy.mount(<CapabilitiesSection />);

    cy.get('#tab-automation').click();
    cy.get('#tab-automation').should('have.attr', 'aria-selected', 'true');
    cy.get('#tab-all').should('have.attr', 'aria-selected', 'false');
    cy.get('#panel-capabilities').should(
      'have.attr',
      'aria-labelledby',
      'tab-automation'
    );
    cy.get('[data-category]:visible').should('have.length', 2);
    cy.contains('Test Automation').should('be.visible');
    cy.contains('Integration Testing').should('be.visible');
    cy.contains('QA Leadership').should('not.be.visible');

    cy.get('#tab-strategy').click();
    cy.get('[data-category]:visible').should('have.length', 2);
    cy.contains('Test Strategy').should('be.visible');
    cy.contains('AI-Assisted QA').should('be.visible');

    cy.get('#tab-leadership').click();
    cy.get('[data-category]:visible').should('have.length', 1);
    cy.contains('QA Leadership').should('be.visible');

    cy.get('#tab-all').click();
    cy.get('[data-category]:visible').should('have.length', 5);
  });

  it('supports keyboard arrow, Home, and End navigation on tabs', () => {
    cy.mount(<CapabilitiesSection />);

    cy.get('#tab-all').focus();
    cy.get('#tab-all').type('{rightarrow}');
    cy.get('#tab-automation')
      .should('be.focused')
      .and('have.attr', 'aria-selected', 'true');
    cy.get('[data-category]:visible').should('have.length', 2);

    cy.get('#tab-automation').type('{end}');
    cy.get('#tab-leadership')
      .should('be.focused')
      .and('have.attr', 'aria-selected', 'true');
    cy.get('[data-category]:visible').should('have.length', 1);

    cy.get('#tab-leadership').type('{leftarrow}');
    cy.get('#tab-strategy')
      .should('be.focused')
      .and('have.attr', 'aria-selected', 'true');

    cy.get('#tab-strategy').type('{home}');
    cy.get('#tab-all')
      .should('be.focused')
      .and('have.attr', 'aria-selected', 'true');
  });
});
