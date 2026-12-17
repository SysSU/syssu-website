import {
  CONTACT_CHANNELS,
  DEFAULT_SITE_SETTINGS,
  EXPERIENCE,
  NAV_ITEMS,
  PROJECTS,
  type SiteSettings,
} from '@data/portfolio';
import ApproachContactSection from './ApproachContactSection';
import BackToTopButton from './BackToTopButton';
import ExperienceSection from './ExperienceSection';
import HeroSection from './HeroSection';
import ProjectsSection from './ProjectsSection';
import SiteFooter from './SiteFooter';
import SiteHeader from './SiteHeader';

describe('Portfolio layout and content sections', () => {
  it('renders desktop header navigation links and role CTA', () => {
    cy.viewport(1280, 800);
    cy.mount(<SiteHeader />);

    cy.contains('a', 'SYSSU.COM').should('have.attr', 'href', '/#top');
    cy.contains('OPEN TO SENIOR QA, SDET & LEAD ROLES').should('be.visible');
    NAV_ITEMS.forEach((item) => {
      cy.contains('a', item.desktopLabel)
        .should('be.visible')
        .and('have.attr', 'href', item.href);
    });
    cy.get('button[aria-controls="mobile-navigation-drawer"]').should(
      'not.be.visible'
    );
    cy.contains('a', 'Discuss a Role').should(
      'have.attr',
      'href',
      'mailto:sel@syssu.com'
    );
  });

  it('toggles mobile navigation drawer when desktop nav is hidden', () => {
    cy.viewport(390, 844);
    cy.mount(<SiteHeader />);

    cy.get('#mobile-navigation-drawer').should('not.exist');
    cy.get('button[aria-controls="mobile-navigation-drawer"]')
      .should('be.visible')
      .and('have.attr', 'aria-expanded', 'false')
      .click();

    cy.get('button[aria-controls="mobile-navigation-drawer"]').should(
      'have.attr',
      'aria-expanded',
      'true'
    );
    cy.get('#mobile-navigation-drawer').should('be.visible');
    NAV_ITEMS.forEach((item) => {
      cy.get('#mobile-navigation-drawer')
        .contains('a', item.desktopLabel)
        .should('have.attr', 'href', item.href);
    });

    cy.get('#mobile-navigation-drawer')
      .contains('a', '02 PROJECTS')
      .then(($link) => {
        $link[0].addEventListener('click', (event) => {
          event.preventDefault();
        });
      })
      .click();
    cy.get('#mobile-navigation-drawer').should('not.exist');

    cy.get('button[aria-controls="mobile-navigation-drawer"]').click();
    cy.get('#mobile-navigation-drawer').should('be.visible');
    cy.get('body').type('{esc}');
    cy.get('#mobile-navigation-drawer').should('not.exist');
  });

  it('uses the mobile navigation toggle without horizontal overflow at tablet width', () => {
    cy.viewport(768, 1024);
    cy.mount(<SiteHeader />);

    cy.get('button[aria-controls="mobile-navigation-drawer"]').should(
      'be.visible'
    );
    cy.contains('a', '01 CAPABILITIES').should('not.be.visible');
    cy.document().then((doc) => {
      expect(doc.documentElement.scrollWidth).to.be.at.most(768);
    });
  });

  it('renders all five selected projects with verified GitHub links', () => {
    cy.mount(<ProjectsSection />);

    cy.get('article').should('have.length', PROJECTS.length);
    PROJECTS.forEach((project) => {
      cy.contains('h3', project.title).should('be.visible');
      cy.get(`a[href="${project.repoUrl}"]`)
        .should('have.attr', 'target', '_blank')
        .and('have.attr', 'rel', 'noopener noreferrer');
    });
  });

  it('renders complete career history entries', () => {
    cy.mount(<ExperienceSection />);

    EXPERIENCE.forEach((entry) => {
      cy.contains('h3', entry.company).should('be.visible');
      cy.contains(entry.period).should('be.visible');
      cy.contains(entry.primaryRole).should('be.visible');
    });
  });

  it('places the workflow image between sections 04 and 05 on mobile', () => {
    cy.viewport(390, 844);
    cy.mount(<ApproachContactSection />);

    cy.contains('h2', 'Structured context, verified against the app.').should(
      'be.visible'
    );
    cy.get('[data-testid="workflow-plate"]').should('be.visible');
    CONTACT_CHANNELS.forEach((channel) => {
      cy.get(`#contact a[href="${channel.href}"]`).should(
        'contain.text',
        channel.value
      );
    });

    cy.get('#approach h2').then(($approachHeading) => {
      cy.get('[data-testid="workflow-plate"]').then(($workflowPlate) => {
        cy.get('#contact').then(($contact) => {
          const approachTop = $approachHeading[0].getBoundingClientRect().top;
          const workflowTop = $workflowPlate[0].getBoundingClientRect().top;
          const contactTop = $contact[0].getBoundingClientRect().top;

          expect(workflowTop).to.be.greaterThan(approachTop);
          expect(contactTop).to.be.greaterThan(workflowTop);
        });
      });
    });
  });

  it('renders architectural footer metadata', () => {
    cy.viewport(1280, 800);
    cy.mount(<SiteFooter />);

    cy.contains('SYSSU.COM').should('be.visible');
    cy.contains('VERNON (SELDON) STONE').should('be.visible');
    cy.contains('REDDING, CALIFORNIA').should('be.visible');
    cy.contains('14+ YEARS EXPERIENCE').should('be.visible');
  });

  it('shows the fixed back-to-top button after scrolling and triggers scroll top', () => {
    const onScrollTop = cy.stub().as('scrollTop');
    cy.viewport(390, 844);
    cy.mount(
      <div className="h-[1600px]">
        <BackToTopButton showAfterPx={200} onScrollTop={onScrollTop} />
      </div>
    );

    cy.get('button[aria-label="Back to top"]').should(
      'have.attr',
      'aria-hidden',
      'true'
    );

    cy.scrollTo(0, 300);
    cy.get('button[aria-label="Back to top"]')
      .should('have.attr', 'aria-hidden', 'false')
      .and('be.visible')
      .click();

    cy.get('@scrollTop').should('have.been.calledOnce');
  });

  it('never renders resumePhone or tel links on website sections', () => {
    const resumePhone = '+1 (530) 555-0199';
    const settingsWithPhone: SiteSettings = {
      ...DEFAULT_SITE_SETTINGS,
      resumePhone,
    };

    cy.viewport(1280, 800);
    cy.mount(
      <div>
        <SiteHeader siteSettings={settingsWithPhone} />
        <HeroSection siteSettings={settingsWithPhone} />
        <ApproachContactSection siteSettings={settingsWithPhone} />
        <SiteFooter siteSettings={settingsWithPhone} />
      </div>
    );

    cy.contains(resumePhone).should('not.exist');
    cy.contains('530-555-0199').should('not.exist');
    cy.get('a[href^="tel:"]').should('not.exist');
  });
});
