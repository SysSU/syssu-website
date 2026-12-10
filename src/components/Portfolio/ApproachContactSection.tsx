import Image from 'next/image';
import { DEFAULT_SITE_SETTINGS, type SiteSettings } from '@data/portfolio';
import aiQaWorkflowImage from '@public/ai-qa-workflow-dark.jpg';

interface ApproachContactSectionProps {
  siteSettings?: SiteSettings;
}

export default function ApproachContactSection({
  siteSettings = DEFAULT_SITE_SETTINGS,
}: ApproachContactSectionProps) {
  const workflowSrc = siteSettings.workflowImageUrl ?? aiQaWorkflowImage;

  return (
    <section
      id="approach"
      className="scroll-mt-20 w-full border-b border-outline-variant bg-surface-container-lowest"
    >
      <div className="max-w-[1200px] mx-auto px-page-margin-mobile lg:px-page-margin py-xl lg:py-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg lg:gap-x-xl lg:gap-y-xl items-stretch">
          <div className="lg:col-start-6 lg:col-span-7 lg:row-start-1 flex flex-col gap-md">
            <div className="flex items-center gap-md">
              <span className="font-label text-label-lg text-accent tabular-nums">
                04
              </span>
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                AI-ASSISTED TESTING APPROACH
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              {siteSettings.approachHeading}
            </h2>
            {siteSettings.approachParagraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={`font-body text-body-md text-pretty max-w-prose ${
                  index === siteSettings.approachParagraphs.length - 1
                    ? 'text-on-surface'
                    : 'text-on-surface-variant'
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div
            data-testid="workflow-plate"
            className="lg:col-start-1 lg:col-span-5 lg:row-start-1 lg:row-span-2 bg-surface-container border border-outline flex flex-col justify-between print:hidden"
          >
            <div className="flex items-center justify-between gap-sm p-sm lg:p-md border-b border-outline-variant bg-surface-container-lowest">
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                WORKFLOW // AI-ASSISTED QA
              </span>
              <span className="font-label text-label-sm uppercase text-accent">
                CONTEXT &rarr; VERIFY
              </span>
            </div>
            <div className="aspect-[4/3] lg:aspect-auto lg:flex-1 flex items-center justify-center overflow-hidden bg-surface-container-low relative">
              <Image
                src={workflowSrc}
                alt={siteSettings.workflowImageAlt}
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-contain"
              />
            </div>
          </div>

          <div
            id="contact"
            className="scroll-mt-20 print-break-avoid lg:col-start-6 lg:col-span-7 lg:row-start-2 lg:self-end flex flex-col gap-md"
          >
            <div className="flex items-center justify-between gap-sm">
              <span className="font-label text-label-sm uppercase text-accent">
                05 // CONTACT
              </span>
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                {siteSettings.contactLocationLabel}
              </span>
            </div>
            <div className="border-t border-outline">
              {siteSettings.contactChannels.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noopener noreferrer' : undefined}
                  className="py-md border-b border-outline-variant flex items-center justify-between gap-sm hover:bg-surface-container px-xs lg:px-sm transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span className="font-label text-label-lg uppercase text-on-surface">
                    {channel.label}
                  </span>
                  <span className="inline-flex items-center gap-xs lg:gap-sm font-body text-body-md text-on-surface-variant">
                    <span>{channel.value}</span>
                    <span
                      className="material-symbols-outlined text-title-md text-accent"
                      aria-hidden="true"
                    >
                      arrow_outward
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
