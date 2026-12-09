import { useEffect, useState } from 'react';
import { Inter } from 'next/font/google';
import Background from './background';

const inter = Inter({ subsets: ['latin'] });

const SHADE_CYCLE_INTERVAL_MS = 500;

const POSSIBLE_SHADE_COLORS = [
  {
    shadow: 'shadow-indigo-600/70 dark:shadow-indigo-600/70',
    border: 'border-indigo-600 dark:border-indigo-600',
  },
  {
    shadow: 'shadow-indigo-600/75 dark:shadow-indigo-600/75',
    border: 'border-indigo-600 dark:border-indigo-600',
  },
  {
    shadow: 'shadow-indigo-600/80 dark:shadow-indigo-600/80',
    border: 'border-indigo-600 dark:border-indigo-600',
  },
] as const;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [currentShadowColor, setCurrentShadowColor] = useState(0);
  const [countDirection, setCountDirection] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      if (
        countDirection === 1 &&
        currentShadowColor === POSSIBLE_SHADE_COLORS.length - 1
      ) {
        setCountDirection(-1);
        setCurrentShadowColor(currentShadowColor - 1);
      } else if (countDirection === -1 && currentShadowColor === 0) {
        setCountDirection(1);
        setCurrentShadowColor(currentShadowColor + 1);
      } else if (countDirection === 1) {
        setCurrentShadowColor(currentShadowColor + 1);
      } else if (countDirection === -1) {
        setCurrentShadowColor(currentShadowColor - 1);
      }
    }, SHADE_CYCLE_INTERVAL_MS);

    return () => {
      clearInterval(interval);
    };
  }, [currentShadowColor, countDirection]);

  const currentShade =
    POSSIBLE_SHADE_COLORS.find((_, index) => index === currentShadowColor) ??
    POSSIBLE_SHADE_COLORS[0];

  return (
    <main className={`flex ${inter.className}`}>
      <Background />
      <section className="z-40 m-auto max-w-7xl">
        <div
          className={`
            break-words
          dark:bg-slate-900/95
          bg-slate-900/95
           ${currentShade.border} 
            m-10
            pb-2
            p-6 
            shadow-xl 
            ${currentShade.shadow} 
            border-2
         `}
        >
          {children}
        </div>
      </section>
    </main>
  );
}
