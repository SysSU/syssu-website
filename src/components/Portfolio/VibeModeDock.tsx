import { type ChangeEvent, useEffect, useRef, useState } from 'react';

export interface VibeAudioPlayer {
  loop: boolean;
  volume: number;
  play: () => Promise<void> | void;
  pause: () => void;
}

interface VibeModeDockProps {
  isActive: boolean;
  onActiveChange: (active: boolean) => void;
  audioSrc?: string;
  createAudio?: (src: string) => VibeAudioPlayer;
}

const DEFAULT_AUDIO_SRC = '/audio/sunday_sky_pursuit.mp3';
const DESKTOP_MEDIA_QUERY = '(min-width: 768px)';
const MIN_VOLUME_PERCENT = 0;
const MAX_VOLUME_PERCENT = 100;
const DEFAULT_VOLUME_PERCENT = 40;
const VOLUME_LOW_THRESHOLD = 50;

function defaultCreateAudio(src: string): VibeAudioPlayer {
  return new Audio(src);
}

function clampVolumePercent(value: number): number {
  return Math.min(MAX_VOLUME_PERCENT, Math.max(MIN_VOLUME_PERCENT, value));
}

function getVolumeIconName(volume: number, effectiveMuted: boolean): string {
  if (effectiveMuted) {
    return 'volume_off';
  }
  if (volume < VOLUME_LOW_THRESHOLD) {
    return 'volume_down';
  }
  return 'volume_up';
}

function computeAudioVolume(volume: number, effectiveMuted: boolean): number {
  if (effectiveMuted) {
    return 0;
  }
  return clampVolumePercent(volume) / MAX_VOLUME_PERCENT;
}

interface VibeAudioControlsProps {
  volume: number;
  effectiveMuted: boolean;
  onMuteClick: () => void;
  onVolumeChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

function VibeAudioControls({
  volume,
  effectiveMuted,
  onMuteClick,
  onVolumeChange,
}: VibeAudioControlsProps) {
  const displayedPercent = effectiveMuted ? MIN_VOLUME_PERCENT : volume;
  const volumeIcon = getVolumeIconName(volume, effectiveMuted);

  return (
    <div
      id="vibe-audio-controls"
      role="group"
      aria-label="Vibe Mode audio volume"
      className="inline-flex items-center gap-sm pr-md pl-sm py-sm border-l border-accent/30"
    >
      <button
        type="button"
        id="vibe-mute"
        aria-pressed={effectiveMuted}
        aria-label="Mute Vibe Mode audio"
        onClick={onMuteClick}
        className={`inline-flex items-center justify-center hover:text-on-surface transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
          effectiveMuted ? 'text-on-surface-variant' : 'text-accent'
        }`}
      >
        <span
          id="vibe-volume-icon"
          className="material-symbols-outlined text-label-lg"
          aria-hidden="true"
        >
          {volumeIcon}
        </span>
      </button>
      <input
        type="range"
        id="vibe-volume"
        min={MIN_VOLUME_PERCENT}
        max={MAX_VOLUME_PERCENT}
        value={volume}
        aria-label="Song volume"
        onChange={onVolumeChange}
        className="w-20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      />
      <span
        id="vibe-volume-pct"
        className="font-label text-label-sm text-accent tabular-nums w-8 text-right"
      >
        {displayedPercent}%
      </span>
    </div>
  );
}

export default function VibeModeDock({
  isActive,
  onActiveChange,
  audioSrc = DEFAULT_AUDIO_SRC,
  createAudio = defaultCreateAudio,
}: VibeModeDockProps) {
  const [volume, setVolume] = useState(DEFAULT_VOLUME_PERCENT);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<VibeAudioPlayer | null>(null);

  const effectiveMuted = isMuted || volume === MIN_VOLUME_PERCENT;

  useEffect(() => {
    if (!isActive && audioRef.current !== null) {
      audioRef.current.pause();
    }
  }, [isActive]);

  useEffect(() => {
    if (audioRef.current !== null) {
      audioRef.current.volume = computeAudioVolume(volume, effectiveMuted);
    }
  }, [volume, effectiveMuted]);

  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);
    if (isActive && !mediaQuery.matches) {
      onActiveChange(false);
    }

    function handleViewportChange(event: MediaQueryListEvent): void {
      if (!event.matches) {
        onActiveChange(false);
      }
    }

    mediaQuery.addEventListener('change', handleViewportChange);
    return () => {
      mediaQuery.removeEventListener('change', handleViewportChange);
    };
  }, [isActive, onActiveChange]);

  useEffect(() => {
    return () => {
      if (audioRef.current !== null) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  function handleToggleClick(): void {
    if (isActive) {
      onActiveChange(false);
      return;
    }

    if (!window.matchMedia(DESKTOP_MEDIA_QUERY).matches) {
      return;
    }

    if (audioRef.current === null) {
      audioRef.current = createAudio(audioSrc);
    }

    const player = audioRef.current;
    player.loop = true;
    player.volume = computeAudioVolume(volume, effectiveMuted);
    void Promise.resolve(player.play()).catch(() => undefined);
    onActiveChange(true);
  }

  function handleVolumeChange(event: ChangeEvent<HTMLInputElement>): void {
    const nextVolume = clampVolumePercent(Number(event.target.value));
    setVolume(nextVolume);
    if (nextVolume > MIN_VOLUME_PERCENT) {
      setIsMuted(false);
    }
  }

  function handleMuteClick(): void {
    if (effectiveMuted) {
      if (volume === MIN_VOLUME_PERCENT) {
        setVolume(DEFAULT_VOLUME_PERCENT);
      }
      setIsMuted(false);
      return;
    }

    setIsMuted(true);
  }

  return (
    <div
      id="vibe-dock"
      data-vibe-active={isActive ? 'true' : 'false'}
      className={`fixed bottom-lg right-lg z-50 hidden md:inline-flex print:hidden items-center rounded-full border bg-surface-container-lowest/90 backdrop-blur-md transition-all duration-state-change ease-state-change ${
        isActive
          ? 'border-accent shadow-[0_0_14px_rgba(0,229,153,0.28)]'
          : 'border-outline-variant shadow-[0_8px_24px_rgba(6,8,16,0.75)]'
      }`}
    >
      <button
        type="button"
        id="vibe-toggle"
        aria-pressed={isActive}
        onClick={handleToggleClick}
        className={`inline-flex items-center gap-xs px-md py-sm rounded-full font-label text-label-sm uppercase transition-colors duration-state-change ease-state-change hover:text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
          isActive ? 'text-on-surface' : 'text-on-surface-variant'
        }`}
      >
        <span
          id="vibe-dot"
          aria-hidden="true"
          className={`w-2 h-2 rounded-full transition-all duration-state-change ease-state-change ${
            isActive
              ? 'bg-accent shadow-[0_0_8px_#00E599]'
              : 'bg-on-surface-variant/50'
          }`}
        />
        <span
          className="material-symbols-outlined text-label-lg"
          aria-hidden="true"
        >
          auto_awesome
        </span>
        <span>Vibe Mode</span>
      </button>
      {isActive && (
        <VibeAudioControls
          volume={volume}
          effectiveMuted={effectiveMuted}
          onMuteClick={handleMuteClick}
          onVolumeChange={handleVolumeChange}
        />
      )}
    </div>
  );
}
