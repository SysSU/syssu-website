import { EXPERIENCE, type ExperienceItem } from '@data/portfolio';

interface ExperienceSectionProps {
  experience?: readonly ExperienceItem[];
}

export default function ExperienceSection({
  experience = EXPERIENCE,
}: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="scroll-mt-20 w-full border-b border-outline-variant bg-surface"
    >
      <div className="max-w-[1200px] mx-auto px-page-margin-mobile lg:px-page-margin py-xl lg:py-2xl flex flex-col gap-lg lg:gap-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xs lg:gap-md items-end">
          <div className="lg:col-span-1">
            <span className="font-label text-label-lg text-accent tabular-nums">
              03
            </span>
          </div>
          <div className="lg:col-span-3">
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              EXPERIENCE
            </span>
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Career History
            </h2>
          </div>
        </div>

        <div className="border-t border-outline">
          {experience.map((item, idx) => {
            const isLast = idx === experience.length - 1;
            return (
              <div
                key={`${item.company}-${item.period}`}
                className={`print-break-avoid py-lg grid grid-cols-1 lg:grid-cols-12 gap-sm lg:gap-md ${
                  isLast ? '' : 'border-b border-outline-variant'
                }`}
              >
                <div className="lg:col-span-4 flex flex-col gap-xs">
                  <span
                    className={`font-label text-label-sm uppercase tabular-nums lg:order-2 ${
                      item.isCurrent === true
                        ? 'text-accent'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    {item.period}
                  </span>
                  <h3 className="font-title text-title-md text-on-surface lg:order-1">
                    {item.company}
                  </h3>
                </div>

                <div className="lg:col-span-8 flex flex-col gap-sm">
                  <div className="flex flex-col gap-xs">
                    <span className="font-label text-label-lg uppercase text-on-surface">
                      {item.primaryRole}
                    </span>
                    {item.secondaryRole !== undefined && (
                      <span className="font-label text-label-sm uppercase text-on-surface-variant">
                        {item.secondaryRole}
                      </span>
                    )}
                  </div>
                  <ul className="flex flex-col gap-xs font-body text-body-md text-on-surface-variant">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{`— ${highlight}`}</li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
