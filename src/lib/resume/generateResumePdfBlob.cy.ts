import { DEFAULT_PORTFOLIO_DATA, type PortfolioData } from '@data/portfolio';
import { generateResumePdfBlob } from './generateResumePdfBlob';

interface PdfBlobInspection {
  readonly isBlob: boolean;
  readonly type: string;
  readonly size: number;
  readonly header: string;
  readonly tail: string;
}

async function inspectGeneratedPdf(
  portfolio: PortfolioData
): Promise<PdfBlobInspection> {
  const blob = await generateResumePdfBlob(portfolio);
  const buffer = await blob.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const decoder = new TextDecoder('latin1');
  const header = decoder.decode(bytes.slice(0, 5));
  const tail = decoder.decode(bytes.slice(Math.max(0, bytes.length - 32)));

  return {
    isBlob: blob instanceof Blob,
    type: blob.type,
    size: blob.size,
    header,
    tail,
  };
}

describe('generateResumePdfBlob (browser bundle)', () => {
  it('renders DEFAULT_PORTFOLIO_DATA into a valid non-empty PDF blob in the browser', () => {
    cy.wrap(inspectGeneratedPdf(DEFAULT_PORTFOLIO_DATA), {
      timeout: 15000,
    }).should((result) => {
      const pdf = result as PdfBlobInspection;
      expect(pdf.isBlob).to.equal(true);
      expect(pdf.type).to.equal('application/pdf');
      expect(pdf.size).to.be.greaterThan(1000);
      expect(pdf.header).to.equal('%PDF-');
      expect(pdf.tail).to.include('%%EOF');
    });
  });

  it('renders edge-case CMS data without React duplicate-key warnings or runtime errors', () => {
    const unsafeHref = ['java', 'script:alert(1)'].join('');
    const consoleErrorSpy = cy.spy(console, 'error').as('consoleError');
    const edgeCasePortfolio: PortfolioData = {
      ...DEFAULT_PORTFOLIO_DATA,
      siteSettings: {
        ...DEFAULT_PORTFOLIO_DATA.siteSettings,
        brandLabel: 'Syssu Portfolio',
        coreTooling: ['Playwright', 'Playwright', 'TypeScript'],
        approachParagraphs: ['Repeated paragraph.', 'Repeated paragraph.'],
        contactChannels: [
          {
            label: 'LinkedIn',
            value: 'Long Profile',
            href: 'https://www.linkedin.com/in/superlongunbrokenusernamewithoutanyhyphensatall-extra-slug/',
            external: true,
          },
          {
            label: 'Unsafe',
            value: 'Plain Contact Value',
            href: unsafeHref,
            external: true,
          },
        ],
      },
      experience: [
        {
          ...DEFAULT_PORTFOLIO_DATA.experience[0],
          highlights: ['Duplicate bullet.', 'Duplicate bullet.'],
        },
      ],
      projects: [
        {
          ...DEFAULT_PORTFOLIO_DATA.projects[0],
          repoUrl: '',
          highlights: ['Same highlight.', 'Same highlight.'],
          tags: ['TypeScript', 'TypeScript'],
        },
        {
          ...DEFAULT_PORTFOLIO_DATA.projects[1],
          repoUrl: unsafeHref,
        },
      ],
    };

    cy.wrap(inspectGeneratedPdf(edgeCasePortfolio), {
      timeout: 15000,
    }).should((result) => {
      const pdf = result as PdfBlobInspection;
      expect(pdf.isBlob).to.equal(true);
      expect(pdf.type).to.equal('application/pdf');
      expect(pdf.size).to.be.greaterThan(1000);
      expect(pdf.header).to.equal('%PDF-');
      expect(pdf.tail).to.include('%%EOF');
      expect(consoleErrorSpy.callCount).to.equal(0);
    });
  });

  it('renders a valid PDF blob when resumePhone is populated with a tel: link', () => {
    const consoleErrorSpy = cy.spy(console, 'error').as('consoleError');
    const phonePortfolio: PortfolioData = {
      ...DEFAULT_PORTFOLIO_DATA,
      siteSettings: {
        ...DEFAULT_PORTFOLIO_DATA.siteSettings,
        resumePhone: '+1 (530) 555-0199',
      },
    };

    cy.wrap(inspectGeneratedPdf(phonePortfolio), {
      timeout: 15000,
    }).should((result) => {
      const pdf = result as PdfBlobInspection;
      expect(pdf.isBlob).to.equal(true);
      expect(pdf.type).to.equal('application/pdf');
      expect(pdf.size).to.be.greaterThan(1000);
      expect(pdf.header).to.equal('%PDF-');
      expect(pdf.tail).to.include('%%EOF');
      expect(consoleErrorSpy.callCount).to.equal(0);
    });
  });
});
