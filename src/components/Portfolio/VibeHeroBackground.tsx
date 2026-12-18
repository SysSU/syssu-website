import Image from 'next/image';
import { useEffect, useRef } from 'react';
import vibeHeroBackdrop from '@public/vibe_hero_coder_mountains.jpg';
import { startVibeRain } from '@/utils/vibeRainCanvas';

interface VibeHeroBackgroundProps {
  isActive: boolean;
}

interface HillLight {
  readonly cx: string;
  readonly cy: string;
  readonly r: string;
  readonly fill: string;
  readonly duration: string;
  readonly delay: string;
}

const HILL_LIGHTS: readonly HillLight[] = [
  {
    cx: '1142',
    cy: '312',
    r: '2.5',
    fill: '#fbbf24',
    duration: '4.8s',
    delay: '0.2s',
  },
  {
    cx: '1238',
    cy: '284',
    r: '2.2',
    fill: '#fde68a',
    duration: '5.9s',
    delay: '1.7s',
  },
  {
    cx: '1334',
    cy: '318',
    r: '2.5',
    fill: '#fbbf24',
    duration: '5.3s',
    delay: '3.1s',
  },
];

export default function VibeHeroBackground({
  isActive,
}: VibeHeroBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!isActive || canvasRef.current === null) {
      return;
    }

    return startVibeRain(canvasRef.current);
  }, [isActive]);

  return (
    <div
      id="vibe-hero-bg"
      aria-hidden="true"
      className={`hidden md:block print:hidden pointer-events-none absolute inset-0 transition-opacity duration-300 ease-state-change ${
        isActive ? 'opacity-100 vibe-active' : 'opacity-0'
      }`}
    >
      <Image
        src={vibeHeroBackdrop}
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-right"
      />
      <svg
        viewBox="0 0 1376 768"
        preserveAspectRatio="xMaxYMid slice"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          <clipPath id="vibe-left-monitor">
            <polygon points="566,336 730,342 730,474 566,514" />
          </clipPath>
          <clipPath id="vibe-right-monitor">
            <polygon points="750,344 860,346 860,446 750,456" />
          </clipPath>
          <linearGradient id="vibe-scan-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00E599" stopOpacity="0" />
            <stop offset="50%" stopColor="#00E599" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#00E599" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id="vibe-scan-grad-violet"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0%" stopColor="#7C3AED" stopOpacity="0" />
            <stop offset="50%" stopColor="#E8ECFF" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
          </linearGradient>
          <filter
            id="vibe-light-glow"
            x="-80%"
            y="-80%"
            width="260%"
            height="260%"
          >
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g filter="url(#vibe-light-glow)">
          {HILL_LIGHTS.map((light) => (
            <circle
              key={`${light.cx}-${light.cy}`}
              className="vibe-city-light"
              cx={light.cx}
              cy={light.cy}
              r={light.r}
              fill={light.fill}
              style={{
                animationDuration: light.duration,
                animationDelay: light.delay,
              }}
            />
          ))}
        </g>

        <g clipPath="url(#vibe-left-monitor)">
          <rect
            className="vibe-monitor-glow"
            x="566"
            y="336"
            width="164"
            height="178"
            fill="#00E599"
            opacity="0.08"
          />
          <g className="vibe-scan-bar" style={{ animationDuration: '4.8s' }}>
            <rect
              x="566"
              y="336"
              width="164"
              height="28"
              fill="url(#vibe-scan-grad)"
            />
            <rect
              x="566"
              y="349"
              width="164"
              height="1.5"
              fill="#00E599"
              opacity="0.55"
            />
          </g>
          <rect
            className="vibe-cursor"
            x="634"
            y="454"
            width="6"
            height="9"
            fill="#00E599"
          />
        </g>

        <g clipPath="url(#vibe-right-monitor)">
          <rect
            className="vibe-monitor-glow"
            x="750"
            y="344"
            width="110"
            height="112"
            fill="#7C3AED"
            opacity="0.08"
            style={{ animationDelay: '1.2s' }}
          />
          <g
            className="vibe-scan-bar"
            style={{ animationDuration: '5.6s', animationDelay: '1.5s' }}
          >
            <rect
              x="750"
              y="344"
              width="110"
              height="24"
              fill="url(#vibe-scan-grad-violet)"
            />
            <rect
              x="750"
              y="355"
              width="110"
              height="1.5"
              fill="#E8ECFF"
              opacity="0.5"
            />
          </g>
          <rect
            className="vibe-cursor"
            x="786"
            y="426"
            width="5"
            height="8"
            fill="#E8ECFF"
            style={{ animationDelay: '0.4s' }}
          />
        </g>
      </svg>

      <canvas
        id="vibe-rain-canvas"
        ref={canvasRef}
        className="absolute inset-y-0 right-0 w-[39%] h-full opacity-75"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/85 to-surface/40" />
    </div>
  );
}
