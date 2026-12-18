import { startVibeRain } from './vibeRainCanvas';

const CANVAS_WIDTH = 400;
const CANVAS_HEIGHT = 600;
const INITIAL_RAF_ID = 42;

function createMockCanvas() {
  const clearRect = cy.stub();
  const beginPath = cy.stub();
  const moveTo = cy.stub();
  const lineTo = cy.stub();
  const stroke = cy.stub();

  const ctx = {
    lineWidth: 0,
    strokeStyle: '',
    clearRect,
    beginPath,
    moveTo,
    lineTo,
    stroke,
  };

  const canvas = {
    width: 0,
    height: 0,
    getBoundingClientRect: () => ({
      width: CANVAS_WIDTH,
      height: CANVAS_HEIGHT,
    }),
    getContext: () => ctx,
  } as unknown as HTMLCanvasElement;

  return { canvas, clearRect, stroke };
}

describe('startVibeRain', () => {
  it('skips requestAnimationFrame and clears canvas when reduced motion is preferred', () => {
    const { canvas, clearRect, stroke } = createMockCanvas();
    cy.window().then((win) => {
      cy.stub(win, 'matchMedia').returns({ matches: true });
      const rafStub = cy.stub(win, 'requestAnimationFrame');

      const stop = startVibeRain(canvas);

      expect(rafStub.callCount).to.equal(0);
      expect(stroke.callCount).to.equal(0);
      expect(clearRect.callCount).to.equal(1);
      stop();
    });
  });

  it('draws rain frames via requestAnimationFrame and cancels, unbinds, and clears on cleanup', () => {
    const { canvas, clearRect, stroke } = createMockCanvas();
    let frameCallback: FrameRequestCallback | undefined;

    cy.window().then((win) => {
      cy.stub(win, 'matchMedia').returns({ matches: false });
      const rafStub = cy
        .stub(win, 'requestAnimationFrame')
        .callsFake((cb: FrameRequestCallback) => {
          frameCallback = cb;
          return INITIAL_RAF_ID;
        });
      const cancelStub = cy.stub(win, 'cancelAnimationFrame');
      const addResizeSpy = cy.spy(win, 'addEventListener');
      const removeResizeSpy = cy.spy(win, 'removeEventListener');

      const stop = startVibeRain(canvas);

      expect(canvas.width).to.equal(CANVAS_WIDTH);
      expect(canvas.height).to.equal(CANVAS_HEIGHT);
      expect(rafStub.callCount).to.equal(1);
      expect(addResizeSpy.calledWith('resize')).to.equal(true);

      frameCallback?.(0);
      expect(stroke.callCount).to.be.greaterThan(0);
      expect(rafStub.callCount).to.equal(2);

      stop();

      expect(cancelStub.calledWithExactly(INITIAL_RAF_ID)).to.equal(true);
      expect(removeResizeSpy.calledWith('resize')).to.equal(true);
      expect(
        clearRect.calledWithExactly(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)
      ).to.equal(true);
    });
  });
});
