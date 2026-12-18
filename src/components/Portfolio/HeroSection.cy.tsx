import HeroSection from './HeroSection';
import {
  CONTACT_EMAIL,
  DEFAULT_SITE_SETTINGS,
  GITHUB_URL,
  LINKEDIN_URL,
} from '@data/portfolio';

interface TwoColumnOptions {
  width: number;
  height: number;
  minPlateWidth?: number;
}

function assertNoHorizontalOverflow(viewportWidth: number): void {
  cy.document().then((doc) => {
    expect(doc.documentElement.scrollWidth).to.be.at.most(viewportWidth);
  });
}

function assertSingleColumnOrder(): void {
  cy.get('[data-testid="hero-intro"]').then(($intro) => {
    cy.get('[data-testid="portrait-plate"]').then(($plate) => {
      const introRect = $intro[0].getBoundingClientRect();
      const plateRect = $plate[0].getBoundingClientRect();
      expect(introRect.bottom).to.be.at.most(plateRect.top);
    });
  });

  cy.get('[data-testid="hero-actions"]').then(($actions) => {
    cy.get('nav[aria-label="Section navigation"]').then(($nav) => {
      cy.get('[data-testid="hero-metrics"]').then(($metrics) => {
        const actionsRect = $actions[0].getBoundingClientRect();
        const navRect = $nav[0].getBoundingClientRect();
        const metricsRect = $metrics[0].getBoundingClientRect();
        expect(actionsRect.bottom).to.be.at.most(navRect.top);
        expect(navRect.bottom).to.be.at.most(metricsRect.top);
      });
    });
  });
}

function assertSquarePortraitFrame(): void {
  cy.get('[data-testid="portrait-frame"]').then(($frame) => {
    const frameRect = $frame[0].getBoundingClientRect();
    expect(Math.abs(frameRect.width - frameRect.height)).to.be.at.most(2);
  });
}

function assertTwoColumnLayout({
  width,
  height,
  minPlateWidth,
}: TwoColumnOptions): void {
  cy.viewport(width, height);
  cy.mount(<HeroSection />);
  cy.get('nav[aria-label="Section navigation"]').should('not.be.visible');

  cy.get('[data-testid="portrait-plate"]').then(($plate) => {
    cy.get('[data-testid="hero-intro"]').then(($intro) => {
      const plateRect = $plate[0].getBoundingClientRect();
      const introRect = $intro[0].getBoundingClientRect();
      expect(plateRect.right).to.be.at.most(introRect.left);
      expect(plateRect.width).to.be.lessThan(width * 0.5);
      expect(plateRect.width).to.be.lessThan(introRect.width);
      expect(Math.abs(plateRect.height - introRect.height)).to.be.at.most(2);
      if (minPlateWidth !== undefined) {
        expect(plateRect.width).to.be.greaterThan(minPlateWidth);
      }
    });
  });

  assertNoHorizontalOverflow(width);
}

function assertTabletRightColumnOrder(): void {
  cy.get('h1').then(($h1) => {
    cy.get('[data-testid="hero-metrics"]').then(($metrics) => {
      cy.get('[data-testid="hero-actions"]').then(($actions) => {
        const h1Rect = $h1[0].getBoundingClientRect();
        const metricsRect = $metrics[0].getBoundingClientRect();
        const actionsRect = $actions[0].getBoundingClientRect();
        expect(h1Rect.bottom).to.be.at.most(metricsRect.top);
        expect(metricsRect.bottom).to.be.at.most(actionsRect.top);
      });
    });
  });
}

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

  it('renders single-column with visible section nav and no overflow at narrow phone width (320px)', () => {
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

    assertSingleColumnOrder();
    assertSquarePortraitFrame();
    assertNoHorizontalOverflow(320);
  });

  it('caps portrait plate to content width and preserves 1:1 aspect at phone width (390px)', () => {
    cy.viewport(390, 844);
    cy.mount(<HeroSection />);

    cy.get('nav[aria-label="Section navigation"]').should('be.visible');
    cy.get('[data-testid="portrait-plate"]').then(($plate) => {
      const plateRect = $plate[0].getBoundingClientRect();
      expect(plateRect.width).to.be.at.most(350);
    });

    assertSingleColumnOrder();
    assertSquarePortraitFrame();
    assertNoHorizontalOverflow(390);
  });

  it('caps and centers the portrait plate at wide mobile width (640px)', () => {
    cy.viewport(640, 900);
    cy.mount(<HeroSection />);

    cy.get('nav[aria-label="Section navigation"]').should('be.visible');
    assertSingleColumnOrder();
    assertSquarePortraitFrame();

    cy.get('section').then(($section) => {
      cy.get('[data-testid="portrait-plate"]').then(($plate) => {
        const sectionRect = $section[0].getBoundingClientRect();
        const plateRect = $plate[0].getBoundingClientRect();
        const leftMargin = plateRect.left - sectionRect.left;
        const rightMargin = sectionRect.right - plateRect.right;
        expect(plateRect.width).to.be.at.most(390);
        expect(Math.abs(leftMargin - rightMargin)).to.be.at.most(2);
      });
    });

    assertNoHorizontalOverflow(640);
  });

  it('switches to the 5:7 two-column layout and hides inline section nav at 768px', () => {
    assertTwoColumnLayout({ width: 768, height: 1024 });
    assertTabletRightColumnOrder();
  });

  it('maintains the 5:7 two-column layout without overflow at 996px', () => {
    assertTwoColumnLayout({ width: 996, height: 900 });
    assertTabletRightColumnOrder();
  });

  it('removes the 390px portrait cap and renders 56px desktop display heading at 1280px', () => {
    assertTwoColumnLayout({ width: 1280, height: 800, minPlateWidth: 390 });
    assertTabletRightColumnOrder();

    cy.get('h1').should(($h1) => {
      const fontSize = getComputedStyle($h1[0]).fontSize;
      expect(fontSize).to.equal('56px');
    });
  });

  it('configures portrait Image responsive sizes, alt text, framing, and sharp plate geometry', () => {
    cy.mount(<HeroSection />);

    cy.get('[data-testid="portrait-plate"]').should(
      'have.css',
      'border-radius',
      '0px'
    );
    cy.get('[data-testid="portrait-frame"] img')
      .should('have.attr', 'alt', DEFAULT_SITE_SETTINGS.portraitImageAlt)
      .and(
        'have.attr',
        'sizes',
        '(min-width: 768px) 42vw, (min-width: 430px) 390px, 100vw'
      )
      .and('have.class', 'object-cover')
      .and('have.class', 'object-center');
  });

  it('preserves heading/CTA DOM order before the portrait and print layout classes', () => {
    cy.mount(<HeroSection />);

    cy.get('h1').then(($h1) => {
      cy.contains('a', 'Discuss a Role').then(($cta) => {
        cy.get('[data-testid="portrait-frame"] img').then(($img) => {
          const h1ToImg = $h1[0].compareDocumentPosition($img[0]);
          const ctaToImg = $cta[0].compareDocumentPosition($img[0]);
          expect(h1ToImg & Node.DOCUMENT_POSITION_FOLLOWING).to.not.equal(0);
          expect(ctaToImg & Node.DOCUMENT_POSITION_FOLLOWING).to.not.equal(0);
        });
      });
    });

    cy.get('[data-testid="hero-intro"]')
      .should('have.class', 'print:col-span-8')
      .and('have.class', 'md:print:col-span-8');
    cy.get('[data-testid="portrait-plate"]')
      .should('have.class', 'print:max-w-none')
      .and('have.class', 'print:col-span-4')
      .and('have.class', 'md:print:col-span-4')
      .and('have.class', 'print:order-1');
    cy.get('[data-testid="portrait-frame"]')
      .should('have.class', 'print:aspect-square')
      .and('have.class', 'print:flex-none')
      .and('have.class', 'md:print:aspect-square')
      .and('have.class', 'md:print:flex-none');
  });

  it('renders the updated framed hero bio background on mobile and desktop', () => {
    [
      { width: 390, height: 844 },
      { width: 1280, height: 800 },
    ].forEach(({ width, height }) => {
      cy.viewport(width, height);
      cy.mount(<HeroSection />);

      cy.get('[data-testid="hero-bio"]')
        .should('be.visible')
        .and('contain.text', DEFAULT_SITE_SETTINGS.heroBio)
        .and('have.class', 'text-on-surface')
        .and('have.class', 'bg-surface-container-lowest/80')
        .and('have.class', 'backdrop-blur-sm')
        .and('have.class', 'border-l-2')
        .and('have.class', 'border-accent')
        .and('have.class', 'px-md')
        .and('have.class', 'py-sm');
    });
  });

  it('renders paused inactive and running active hero Vibe Mode layers on desktop only', () => {
    cy.viewport(1280, 800);
    cy.mount(<HeroSection isVibeModeActive={false} />);

    cy.get('#vibe-hero-bg')
      .should('have.attr', 'aria-hidden', 'true')
      .and('have.class', 'opacity-0')
      .and('not.have.class', 'vibe-active');
    cy.get('#vibe-hero-bg circle.vibe-city-light')
      .should('have.length', 3)
      .each(($circle) => {
        expect(Number($circle.attr('cy'))).to.be.lessThan(400);
      });
    cy.get('#vibe-hero-bg rect.vibe-city-light').should('not.exist');
    cy.get('.vibe-city-light')
      .first()
      .should(($el) => {
        expect(getComputedStyle($el[0]).animationPlayState).to.equal('paused');
      });

    cy.mount(<HeroSection isVibeModeActive />);

    cy.get('#vibe-hero-bg')
      .should('have.class', 'opacity-100')
      .and('have.class', 'vibe-active');
    cy.get('#vibe-hero-bg img').should('have.attr', 'alt', '');
    cy.get('.vibe-monitor-glow').should('have.length', 2);
    cy.get('.vibe-scan-bar').should('have.length', 2);
    cy.get('.vibe-cursor').should('have.length', 2);
    cy.get('#vibe-rain-canvas').should('exist');
    cy.get('.vibe-city-light')
      .first()
      .should(($el) => {
        expect(getComputedStyle($el[0]).animationPlayState).to.equal('running');
      });

    cy.viewport(390, 844);
    cy.get('#vibe-hero-bg').should('not.be.visible');
  });
});
