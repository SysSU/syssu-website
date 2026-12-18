import { useEffect, useState } from 'react';

const DEFAULT_SHOW_AFTER_PX = 200;

interface BackToTopButtonProps {
  showAfterPx?: number;
  onScrollTop?: () => void;
}

function scrollToPageTop(): void {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export default function BackToTopButton({
  showAfterPx = DEFAULT_SHOW_AFTER_PX,
  onScrollTop = scrollToPageTop,
}: BackToTopButtonProps) {
  const [isVisible, setIsVisible] = useState(showAfterPx === 0);

  useEffect(() => {
    function handleScroll(): void {
      setIsVisible(window.scrollY >= showAfterPx);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [showAfterPx]);

  return (
    <button
      type="button"
      aria-label="Back to top"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      onClick={onScrollTop}
      className={`fixed bottom-md md:bottom-[4.75rem] right-page-margin-mobile lg:right-page-margin z-40 inline-flex items-center justify-center gap-xs h-9 px-sm bg-surface-container-high text-on-surface border border-outline font-label text-label-sm uppercase rounded-sm transition-opacity duration-state-change ease-state-change hover:bg-primary hover:border-primary hover:text-on-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent print:hidden ${
        isVisible
          ? 'opacity-100 pointer-events-auto'
          : 'opacity-0 pointer-events-none'
      }`}
    >
      <span
        className="material-symbols-outlined text-title-md text-accent"
        aria-hidden="true"
      >
        arrow_upward
      </span>
      <span>Top</span>
    </button>
  );
}
