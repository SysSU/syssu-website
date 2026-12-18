import type { GetStaticProps } from 'next';
import { useState } from 'react';
import { ISR_REVALIDATE_SECONDS } from '@/lib/sanity/config';
import { getPortfolioData } from '@/lib/sanity/fetchers';
import { DEFAULT_PORTFOLIO_DATA, type PortfolioData } from '@data/portfolio';
import ApproachContactSection from '@/components/Portfolio/ApproachContactSection';
import CapabilitiesSection from '@/components/Portfolio/CapabilitiesSection';
import ExperienceSection from '@/components/Portfolio/ExperienceSection';
import HeroSection from '@/components/Portfolio/HeroSection';
import ProjectsSection from '@/components/Portfolio/ProjectsSection';
import VibeModeDock from '@/components/Portfolio/VibeModeDock';

export default function Home({
  siteSettings = DEFAULT_PORTFOLIO_DATA.siteSettings,
  capabilities = DEFAULT_PORTFOLIO_DATA.capabilities,
  projects = DEFAULT_PORTFOLIO_DATA.projects,
  experience = DEFAULT_PORTFOLIO_DATA.experience,
}: Partial<PortfolioData>) {
  const [isVibeModeActive, setIsVibeModeActive] = useState(false);
  const portfolioData: PortfolioData = {
    siteSettings,
    capabilities,
    projects,
    experience,
  };

  return (
    <>
      <HeroSection
        siteSettings={siteSettings}
        portfolioData={portfolioData}
        isVibeModeActive={isVibeModeActive}
      />
      <CapabilitiesSection
        capabilities={capabilities}
        coreTooling={siteSettings.coreTooling}
      />
      <ProjectsSection projects={projects} />
      <ExperienceSection experience={experience} />
      <ApproachContactSection siteSettings={siteSettings} />
      <VibeModeDock
        isActive={isVibeModeActive}
        onActiveChange={setIsVibeModeActive}
      />
    </>
  );
}

export const getStaticProps: GetStaticProps<PortfolioData> = async () => {
  const data = await getPortfolioData();
  return {
    props: data,
    revalidate: ISR_REVALIDATE_SECONDS,
  };
};
