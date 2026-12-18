import { useState } from 'react';
import BackToTopButton from './BackToTopButton';
import VibeModeDock, { type VibeAudioPlayer } from './VibeModeDock';

function createStubPlayer(shouldRejectPlay = false) {
  const playStub = shouldRejectPlay
    ? cy.stub().rejects(new Error('Autoplay blocked'))
    : cy.stub().resolves();
  const pauseStub = cy.stub();
  const player: VibeAudioPlayer = {
    loop: false,
    volume: 1,
    play: playStub,
    pause: pauseStub,
  };
  return { player, playStub, pauseStub };
}

interface DockHarnessProps {
  createAudio: (src: string) => VibeAudioPlayer;
  initialActive?: boolean;
  showDock?: boolean;
}

function DockHarness({
  createAudio,
  initialActive = false,
  showDock = true,
}: DockHarnessProps) {
  const [isActive, setIsActive] = useState(initialActive);

  if (!showDock) {
    return null;
  }

  return (
    <VibeModeDock
      isActive={isActive}
      onActiveChange={setIsActive}
      createAudio={createAudio}
    />
  );
}

function setSliderValue(value: number): void {
  cy.get('#vibe-volume').then(($input) => {
    const input = $input[0] as HTMLInputElement;
    const descriptor = Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      'value'
    );
    descriptor?.set?.call(input, String(value));
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });
}

describe('<VibeModeDock />', () => {
  it('renders idle pulsing pill on desktop with volume controls hidden', () => {
    cy.viewport(1280, 800);
    const { player } = createStubPlayer();
    const createAudio = cy.stub().returns(player);

    cy.mount(<DockHarness createAudio={createAudio} />);

    cy.get('#vibe-dock')
      .should('be.visible')
      .and('have.attr', 'data-vibe-active', 'false');
    cy.get('#vibe-toggle')
      .should('have.attr', 'aria-pressed', 'false')
      .and('contain.text', 'Vibe Mode');
    cy.get('#vibe-audio-controls').should('not.exist');
    cy.wrap(createAudio).should('not.have.been.called');

    cy.get('#vibe-dock').should(($dock) => {
      expect(getComputedStyle($dock[0]).animationName).to.include(
        'vibe-idle-glow'
      );
    });
    cy.get('#vibe-dot').should(($dot) => {
      expect(getComputedStyle($dot[0]).animationName).to.include(
        'vibe-idle-dot'
      );
    });
    cy.get('#vibe-toggle .material-symbols-outlined').should(($icon) => {
      expect(getComputedStyle($icon[0]).animationName).to.include(
        'vibe-idle-sparkle'
      );
    });
  });

  it('hides the floating Vibe Mode pill on mobile viewports', () => {
    cy.viewport(390, 844);
    const { player } = createStubPlayer();
    cy.mount(<DockHarness createAudio={() => player} />);

    cy.get('#vibe-dock').should('exist').and('not.be.visible');
  });

  it('toggles active glow, looped MP3 playback, and cleanup on toggle off', () => {
    cy.viewport(1280, 800);
    const { player, playStub, pauseStub } = createStubPlayer();
    const createAudio = cy.stub().returns(player);

    cy.mount(<DockHarness createAudio={createAudio} />);

    cy.get('#vibe-toggle').click();

    cy.wrap(createAudio).should(
      'have.been.calledOnceWithExactly',
      '/audio/sunday_sky_pursuit.mp3'
    );
    cy.wrap(playStub).should('have.been.calledOnce');
    cy.then(() => {
      expect(player.loop).to.equal(true);
      expect(player.volume).to.equal(0.4);
    });

    cy.get('#vibe-dock')
      .should('have.attr', 'data-vibe-active', 'true')
      .and('have.class', 'border-accent');
    cy.get('#vibe-toggle').should('have.attr', 'aria-pressed', 'true');
    cy.get('#vibe-audio-controls').should('be.visible');
    cy.get('#vibe-volume').should('have.value', '40');
    cy.get('#vibe-volume-pct').should('have.text', '40%');
    cy.get('#vibe-volume-icon').should('have.text', 'volume_down');

    cy.get('#vibe-toggle').click();

    cy.wrap(pauseStub).should('have.been.calledOnce');
    cy.get('#vibe-dock').should('have.attr', 'data-vibe-active', 'false');
    cy.get('#vibe-toggle').should('have.attr', 'aria-pressed', 'false');
    cy.get('#vibe-audio-controls').should('not.exist');
  });

  it('updates audio volume, readout, and speaker icon across slider values', () => {
    cy.viewport(1280, 800);
    const { player } = createStubPlayer();
    cy.mount(<DockHarness createAudio={() => player} />);

    cy.get('#vibe-toggle').click();

    setSliderValue(75);
    cy.get('#vibe-volume-pct').should('have.text', '75%');
    cy.get('#vibe-volume-icon').should('have.text', 'volume_up');
    cy.get('#vibe-mute').should('have.attr', 'aria-pressed', 'false');
    cy.then(() => {
      expect(player.volume).to.equal(0.75);
    });

    setSliderValue(0);
    cy.get('#vibe-volume-pct').should('have.text', '0%');
    cy.get('#vibe-volume-icon').should('have.text', 'volume_off');
    cy.get('#vibe-mute').should('have.attr', 'aria-pressed', 'true');
    cy.then(() => {
      expect(player.volume).to.equal(0);
    });
  });

  it('mutes and unmutes audio while preserving slider volume', () => {
    cy.viewport(1280, 800);
    const { player } = createStubPlayer();
    cy.mount(<DockHarness createAudio={() => player} />);

    cy.get('#vibe-toggle').click();

    cy.get('#vibe-mute').click();
    cy.get('#vibe-mute').should('have.attr', 'aria-pressed', 'true');
    cy.get('#vibe-volume-pct').should('have.text', '0%');
    cy.get('#vibe-volume-icon').should('have.text', 'volume_off');
    cy.then(() => {
      expect(player.volume).to.equal(0);
    });

    cy.get('#vibe-mute').click();
    cy.get('#vibe-mute').should('have.attr', 'aria-pressed', 'false');
    cy.get('#vibe-volume-pct').should('have.text', '40%');
    cy.get('#vibe-volume-icon').should('have.text', 'volume_down');
    cy.then(() => {
      expect(player.volume).to.equal(0.4);
    });
  });

  it('auto-unmutes when moving slider above zero and restores 40% when unmuting from zero', () => {
    cy.viewport(1280, 800);
    const { player } = createStubPlayer();
    cy.mount(<DockHarness createAudio={() => player} />);

    cy.get('#vibe-toggle').click();
    cy.get('#vibe-mute').click();
    setSliderValue(65);
    cy.get('#vibe-mute').should('have.attr', 'aria-pressed', 'false');
    cy.get('#vibe-volume-pct').should('have.text', '65%');
    cy.get('#vibe-volume-icon').should('have.text', 'volume_up');
    cy.then(() => {
      expect(player.volume).to.equal(0.65);
    });

    setSliderValue(0);
    cy.get('#vibe-mute').should('have.attr', 'aria-pressed', 'true').click();
    cy.get('#vibe-mute').should('have.attr', 'aria-pressed', 'false');
    cy.get('#vibe-volume').should('have.value', '40');
    cy.get('#vibe-volume-pct').should('have.text', '40%');
    cy.then(() => {
      expect(player.volume).to.equal(0.4);
    });
  });

  it('handles rejected audio.play() promises without crashing', () => {
    cy.viewport(1280, 800);
    const { player, playStub } = createStubPlayer(true);
    cy.mount(<DockHarness createAudio={() => player} />);

    cy.get('#vibe-toggle').click();
    cy.wrap(playStub).should('have.been.calledOnce');
    cy.get('#vibe-dock').should('have.attr', 'data-vibe-active', 'true');
    cy.get('#vibe-audio-controls').should('be.visible');
  });

  it('auto-disables Vibe Mode and pauses audio when resizing below 768px', () => {
    cy.viewport(1280, 800);
    const { player, pauseStub } = createStubPlayer();
    cy.mount(<DockHarness createAudio={() => player} />);

    cy.get('#vibe-toggle').click();
    cy.get('#vibe-dock').should('have.attr', 'data-vibe-active', 'true');

    cy.viewport(390, 844);
    cy.wrap(pauseStub).should('have.been.calledOnce');
    cy.get('#vibe-dock').should('not.be.visible');

    cy.viewport(1280, 800);
    cy.get('#vibe-dock').should('have.attr', 'data-vibe-active', 'false');
    cy.get('#vibe-audio-controls').should('not.exist');
  });

  it('pauses audio playback on unmount', () => {
    cy.viewport(1280, 800);
    const { player, pauseStub } = createStubPlayer();
    const createAudio = () => player;

    cy.mount(<DockHarness createAudio={createAudio} />);
    cy.get('#vibe-toggle').click();
    cy.get('#vibe-dock').should('have.attr', 'data-vibe-active', 'true');

    cy.mount(<DockHarness createAudio={createAudio} showDock={false} />);
    cy.wrap(pauseStub).should('have.been.called');
  });

  it('positions BackToTopButton above VibeModeDock without overlap on desktop', () => {
    cy.viewport(1280, 800);
    const { player } = createStubPlayer();
    cy.mount(
      <div className="h-[1600px]">
        <BackToTopButton showAfterPx={0} />
        <DockHarness createAudio={() => player} />
      </div>
    );

    cy.get('button[aria-label="Back to top"]').then(($topBtn) => {
      cy.get('#vibe-dock').then(($dock) => {
        const topRect = $topBtn[0].getBoundingClientRect();
        const dockRect = $dock[0].getBoundingClientRect();
        expect(topRect.bottom).to.be.at.most(dockRect.top);
      });
    });
  });
});
