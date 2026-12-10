import { type KeyboardEvent, useRef, useState } from 'react';
import { buildCapabilityTabs } from '@/lib/sanity/mappers';
import {
  CAPABILITIES,
  CORE_TOOLING,
  type CapabilityFilter,
  type CapabilityItem,
} from '@data/portfolio';

interface CapabilitiesSectionProps {
  capabilities?: readonly CapabilityItem[];
  coreTooling?: readonly string[];
}

const ACTIVE_TAB_CLASS =
  'px-sm py-xs lg:px-md lg:py-sm bg-primary text-on-primary border border-primary font-label text-label-lg uppercase rounded-sm transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

const INACTIVE_TAB_CLASS =
  'px-sm py-xs lg:px-md lg:py-sm bg-surface-container text-on-surface-variant border border-outline-variant font-label text-label-lg uppercase rounded-sm transition-colors duration-state-change ease-state-change hover:bg-surface-container-high hover:text-on-surface hover:border-outline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

const LAST_TAB_OFFSET = 1;

function getNextTabIndex(
  key: string,
  state: { currentIndex: number; count: number }
): number | null {
  const lastIndex = state.count - LAST_TAB_OFFSET;
  switch (key) {
    case 'ArrowRight':
      return state.currentIndex === lastIndex ? 0 : state.currentIndex + 1;
    case 'ArrowLeft':
      return state.currentIndex === 0 ? lastIndex : state.currentIndex - 1;
    case 'Home':
      return 0;
    case 'End':
      return lastIndex;
    default:
      return null;
  }
}

export default function CapabilitiesSection({
  capabilities = CAPABILITIES,
  coreTooling = CORE_TOOLING,
}: CapabilitiesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<CapabilityFilter>('all');
  const tabRefs = useRef<Map<CapabilityFilter, HTMLButtonElement | null>>(
    new Map()
  );

  const tabs = buildCapabilityTabs(capabilities.length);
  const activeTab = tabs.find((tab) => tab.filter === activeFilter) ?? tabs[0];

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ): void {
    const nextIndex = getNextTabIndex(event.key, {
      currentIndex: index,
      count: tabs.length,
    });
    if (nextIndex === null) {
      return;
    }

    const nextTab = tabs.at(nextIndex);
    if (nextTab === undefined) {
      return;
    }

    event.preventDefault();
    setActiveFilter(nextTab.filter);
    tabRefs.current.get(nextTab.filter)?.focus();
  }

  return (
    <section
      id="capabilities"
      className="scroll-mt-20 w-full border-b border-outline-variant bg-surface"
    >
      <div className="max-w-[1200px] mx-auto px-page-margin-mobile lg:px-page-margin py-xl lg:py-2xl flex flex-col gap-lg lg:gap-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xs lg:gap-md items-end">
          <div className="lg:col-span-1">
            <span className="font-label text-label-lg text-accent tabular-nums">
              01
            </span>
          </div>
          <div className="lg:col-span-3">
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              CAPABILITIES
            </span>
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              Technical Strengths &amp; QA Disciplines
            </h2>
          </div>
        </div>

        <div className="w-full">
          <div
            role="tablist"
            aria-label="Filter capabilities by discipline"
            className="flex flex-wrap items-center gap-xs border-b border-outline-variant pb-md print:hidden"
          >
            {tabs.map((tab, index) => {
              const isSelected = tab.filter === activeFilter;
              return (
                <button
                  key={tab.id}
                  ref={(node) => {
                    tabRefs.current.set(tab.filter, node);
                  }}
                  type="button"
                  role="tab"
                  id={tab.id}
                  aria-selected={isSelected}
                  aria-controls="panel-capabilities"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => {
                    setActiveFilter(tab.filter);
                  }}
                  onKeyDown={(event) => {
                    handleTabKeyDown(event, index);
                  }}
                  className={isSelected ? ACTIVE_TAB_CLASS : INACTIVE_TAB_CLASS}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id="panel-capabilities"
            aria-labelledby={activeTab.id}
            tabIndex={0}
            className="pt-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <div className="hidden lg:grid lg:grid-cols-12 gap-md py-md border-b border-outline">
              <div className="lg:col-span-1 font-label text-label-sm uppercase text-on-surface-variant">
                IDX
              </div>
              <div className="lg:col-span-3 font-label text-label-sm uppercase text-on-surface-variant">
                CAPABILITY
              </div>
              <div className="lg:col-span-6 font-label text-label-sm uppercase text-on-surface-variant">
                SCOPE &amp; PRACTICE
              </div>
              <div className="lg:col-span-2 text-right font-label text-label-sm uppercase text-on-surface-variant">
                FOCUS
              </div>
            </div>

            <div className="border-t border-outline lg:hidden" />

            {capabilities.map((capability) => {
              const isVisible =
                activeFilter === 'all' || capability.category === activeFilter;
              return (
                <div
                  key={`${capability.index}-${capability.title}`}
                  data-category={capability.category}
                  className={`${
                    isVisible ? 'grid' : 'hidden print:grid'
                  } print-break-avoid py-lg border-b border-outline-variant grid-cols-1 lg:grid-cols-12 gap-xs lg:gap-md transition-colors duration-state-change ease-state-change hover:bg-surface-container-low`}
                >
                  <div className="lg:col-span-1 flex items-center gap-xs font-label text-label-lg text-accent tabular-nums">
                    <span>{capability.index}</span>
                    <span className="lg:hidden uppercase text-accent">
                      {`// ${capability.focus}`}
                    </span>
                  </div>
                  <div className="lg:col-span-3 font-title text-title-md text-on-surface">
                    {capability.title}
                  </div>
                  <div className="lg:col-span-6 font-body text-body-md text-on-surface-variant text-pretty">
                    {capability.scope}
                  </div>
                  <div className="hidden lg:block lg:col-span-2 text-right font-label text-label-sm uppercase text-on-surface-variant">
                    {capability.focus}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-sm lg:gap-md items-start lg:items-center pt-sm lg:pt-md border-t border-outline-variant">
          <div className="lg:col-span-4">
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              CORE TOOLING &amp; STACK
            </span>
          </div>
          <div className="lg:col-span-8 flex flex-wrap items-center gap-xs">
            {coreTooling.map((tool) => (
              <span
                key={tool}
                className="px-sm py-xs lg:px-md bg-surface-container border border-outline-variant font-label text-label-lg text-on-surface"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
