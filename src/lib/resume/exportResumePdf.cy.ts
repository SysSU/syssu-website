import { DEFAULT_PORTFOLIO_DATA } from '@data/portfolio';
import {
  openResumePdfInNewTab,
  triggerBlobDownload,
  type PreviewWindowLike,
} from './exportResumePdf';

function createMockPreviewWindow(aliasPrefix = 'preview'): PreviewWindowLike {
  return {
    closed: false,
    opener: { origin: 'https://syssu.com' },
    document: {
      title: '',
      body: {
        textContent: '',
      },
    },
    location: {
      replace: cy.stub().as(`${aliasPrefix}Replace`),
    },
    close: cy.stub().as(`${aliasPrefix}Close`),
  };
}

describe('openResumePdfInNewTab', () => {
  it('opens a placeholder tab immediately and replaces its location with the generated PDF blob URL', () => {
    const previewWindow = createMockPreviewWindow('first');
    const openWindow = cy.stub().returns(previewWindow);
    const generateBlob = cy
      .stub()
      .resolves(new Blob(['%PDF-1.4'], { type: 'application/pdf' }));
    const createObjectUrl = cy.stub().returns('blob:https://syssu.com/first');
    const revokeObjectUrl = cy.stub();
    const fallbackDownloadUrl = cy.stub();

    cy.wrap(
      openResumePdfInNewTab(DEFAULT_PORTFOLIO_DATA, {
        generateBlob,
        openWindow,
        createObjectUrl,
        revokeObjectUrl,
        fallbackDownloadUrl,
      })
    ).then(() => {
      expect(openWindow).to.have.been.calledOnceWithExactly('', '_blank');
      expect(previewWindow.document?.title).to.equal(
        'Generating Resume PDF...'
      );
      expect(previewWindow.opener).to.equal(null);
      expect(previewWindow.location.replace).to.have.been.calledOnceWithExactly(
        'blob:https://syssu.com/first'
      );
      expect(fallbackDownloadUrl.callCount).to.equal(0);
    });
  });

  it('does not trigger fallback or allocate a blob URL if the user closed the placeholder tab', () => {
    const previewWindow = createMockPreviewWindow('cancelled');
    const createObjectUrl = cy.stub();
    const fallbackDownloadUrl = cy.stub();

    cy.wrap(
      openResumePdfInNewTab(DEFAULT_PORTFOLIO_DATA, {
        generateBlob: () => {
          previewWindow.closed = true;
          return Promise.resolve(
            new Blob(['%PDF-1.4'], { type: 'application/pdf' })
          );
        },
        openWindow: () => previewWindow,
        createObjectUrl,
        revokeObjectUrl: cy.stub(),
        fallbackDownloadUrl,
      })
    ).then(() => {
      expect(createObjectUrl.callCount).to.equal(0);
      expect(fallbackDownloadUrl.callCount).to.equal(0);
    });
    cy.get('@cancelledReplace').should('not.have.been.called');
  });

  it('keeps still-open PDF tab blob URLs alive and revokes only closed tabs on subsequent exports', () => {
    const firstWindow = createMockPreviewWindow('tabOne');
    const secondWindow = createMockPreviewWindow('tabTwo');
    const thirdWindow = createMockPreviewWindow('tabThree');
    const revokeFirst = cy.stub();
    const revokeSecond = cy.stub();
    const generateBlob = cy
      .stub()
      .resolves(new Blob(['%PDF-1.4'], { type: 'application/pdf' }));

    cy.wrap(
      openResumePdfInNewTab(DEFAULT_PORTFOLIO_DATA, {
        generateBlob,
        openWindow: () => firstWindow,
        createObjectUrl: () => 'blob:https://syssu.com/one',
        revokeObjectUrl: revokeFirst,
        fallbackDownloadUrl: cy.stub(),
      })
    )
      .then(() =>
        openResumePdfInNewTab(DEFAULT_PORTFOLIO_DATA, {
          generateBlob,
          openWindow: () => secondWindow,
          createObjectUrl: () => 'blob:https://syssu.com/two',
          revokeObjectUrl: revokeSecond,
          fallbackDownloadUrl: cy.stub(),
        })
      )
      .then(() => {
        expect(revokeFirst.callCount).to.equal(0);
        firstWindow.closed = true;
        return openResumePdfInNewTab(DEFAULT_PORTFOLIO_DATA, {
          generateBlob,
          openWindow: () => thirdWindow,
          createObjectUrl: () => 'blob:https://syssu.com/three',
          revokeObjectUrl: cy.stub(),
          fallbackDownloadUrl: cy.stub(),
        });
      })
      .then(() => {
        expect(revokeFirst).to.have.been.calledOnceWithExactly(
          'blob:https://syssu.com/one'
        );
        expect(revokeSecond.callCount).to.equal(0);
      });
  });

  it('falls back to downloading with the resume filename and schedules cleanup when popups are blocked', () => {
    const fallbackDownloadUrl = cy.stub();
    const revokeObjectUrl = cy.stub();
    let scheduledCleanup: (() => void) | undefined;
    const scheduleRevoke = cy
      .stub()
      .callsFake((callback: () => void, delayMs: number) => {
        expect(delayMs).to.be.greaterThan(0);
        scheduledCleanup = callback;
      });

    cy.wrap(
      openResumePdfInNewTab(DEFAULT_PORTFOLIO_DATA, {
        generateBlob: () =>
          Promise.resolve(new Blob(['%PDF-1.4'], { type: 'application/pdf' })),
        openWindow: () => null,
        createObjectUrl: () => 'blob:https://syssu.com/fallback',
        revokeObjectUrl,
        fallbackDownloadUrl,
        scheduleRevoke,
      })
    ).then(() => {
      expect(fallbackDownloadUrl).to.have.been.calledOnceWithExactly(
        'blob:https://syssu.com/fallback',
        'Vernon-Seldon-Stone-Resume.pdf'
      );
      expect(revokeObjectUrl.callCount).to.equal(0);
      scheduledCleanup?.();
      expect(revokeObjectUrl).to.have.been.calledOnceWithExactly(
        'blob:https://syssu.com/fallback'
      );
    });
  });

  it('closes the placeholder tab and surfaces the error when PDF generation fails', () => {
    const previewWindow = createMockPreviewWindow('failed');

    cy.wrap(
      openResumePdfInNewTab(DEFAULT_PORTFOLIO_DATA, {
        generateBlob: () => Promise.reject(new Error('PDF failure')),
        openWindow: () => previewWindow,
        createObjectUrl: cy.stub(),
        revokeObjectUrl: cy.stub(),
        fallbackDownloadUrl: cy.stub(),
      }).then(
        () => 'resolved',
        (error: Error) => error.message
      )
    ).should('equal', 'PDF failure');

    cy.get('@failedClose').should('have.been.calledOnce');
  });

  it('triggers a download anchor with the resume filename and without target=_blank', () => {
    const captured: {
      href: string;
      download: string;
      target: string;
      clicked: boolean;
    } = {
      href: '',
      download: '',
      target: '',
      clicked: false,
    };

    const originalCreateElement = document.createElement.bind(document);
    cy.stub(document, 'createElement').callsFake((tagName: string) => {
      const element = originalCreateElement(tagName);
      if (tagName.toLowerCase() === 'a') {
        const anchor = element as HTMLAnchorElement;
        cy.stub(anchor, 'click').callsFake(() => {
          captured.href = anchor.getAttribute('href') ?? '';
          captured.download = anchor.download;
          captured.target = anchor.target;
          captured.clicked = true;
        });
      }
      return element;
    });

    triggerBlobDownload(
      'blob:https://syssu.com/download',
      'Vernon-Seldon-Stone-Resume.pdf'
    );

    expect(captured.clicked).to.equal(true);
    expect(captured.href).to.equal('blob:https://syssu.com/download');
    expect(captured.download).to.equal('Vernon-Seldon-Stone-Resume.pdf');
    expect(captured.target).to.equal('');
    expect(
      document.querySelector('a[href="blob:https://syssu.com/download"]')
    ).to.equal(null);
  });
});
