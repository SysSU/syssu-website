export default function SiteFooter() {
  return (
    <footer className="w-full bg-surface-container-lowest">
      <div className="max-w-[1200px] mx-auto px-page-margin-mobile lg:px-page-margin py-lg grid grid-cols-2 lg:grid-cols-4 print:grid-cols-4 gap-md">
        <span className="font-label text-label-sm uppercase text-on-surface">
          SYSSU.COM
        </span>
        <span className="hidden lg:inline-block print:inline-block font-label text-label-sm uppercase text-on-surface-variant">
          VERNON (SELDON) STONE
        </span>
        <span className="hidden lg:inline-block print:inline-block font-label text-label-sm uppercase text-on-surface-variant">
          REDDING, CALIFORNIA
        </span>
        <span className="font-label text-label-sm uppercase text-on-surface-variant text-right tabular-nums">
          14+ YEARS EXPERIENCE
        </span>
      </div>
    </footer>
  );
}
