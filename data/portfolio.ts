export type CapabilityCategory = 'automation' | 'strategy' | 'leadership';
export type CapabilityFilter = 'all' | CapabilityCategory;

export interface NavItem {
  readonly href: string;
  readonly desktopLabel: string;
  readonly mobileLabel: string;
}

export interface HeroMetric {
  readonly label: string;
  readonly value: string;
  readonly emphasized?: boolean;
}

export interface CapabilityTab {
  readonly id: string;
  readonly filter: CapabilityFilter;
  readonly label: string;
}

export interface CapabilityItem {
  readonly index: string;
  readonly category: CapabilityCategory;
  readonly focus: string;
  readonly title: string;
  readonly scope: string;
}

export interface ProjectItem {
  readonly indexLabel: string;
  readonly repoLabel: string;
  readonly title: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly attribution?: string;
  readonly tags: readonly string[];
  readonly repoUrl: string;
  readonly fullWidthOnDesktop?: boolean;
}

export interface ExperienceItem {
  readonly company: string;
  readonly period: string;
  readonly isCurrent?: boolean;
  readonly primaryRole: string;
  readonly secondaryRole?: string;
  readonly highlights: readonly string[];
}

export interface ContactChannel {
  readonly label: string;
  readonly value: string;
  readonly href: string;
  readonly external: boolean;
}

export interface SiteSettings {
  readonly brandLabel: string;
  readonly headerStatusText: string;
  readonly primaryCtaLabel: string;
  readonly primaryCtaUrl: string;
  readonly linkedinUrl: string;
  readonly githubUrl: string;
  readonly heroEyebrow: string;
  readonly heroHeadline: string;
  readonly heroBio: string;
  readonly profileName: string;
  readonly profileSpecBadge: string;
  readonly profileRoleLabel: string;
  readonly profileLocationLabel: string;
  readonly portraitImageUrl: string | null;
  readonly portraitImageAlt: string;
  readonly heroMetrics: readonly HeroMetric[];
  readonly coreTooling: readonly string[];
  readonly approachHeading: string;
  readonly approachParagraphs: readonly string[];
  readonly workflowImageUrl: string | null;
  readonly workflowImageAlt: string;
  readonly contactLocationLabel: string;
  readonly contactChannels: readonly ContactChannel[];
  readonly resumePhone: string | null;
  readonly footerName: string;
  readonly footerLocation: string;
  readonly footerExperienceLabel: string;
}

export interface PortfolioData {
  readonly siteSettings: SiteSettings;
  readonly capabilities: readonly CapabilityItem[];
  readonly projects: readonly ProjectItem[];
  readonly experience: readonly ExperienceItem[];
}

export const CONTACT_EMAIL = 'mailto:sel@syssu.com';
export const LINKEDIN_URL =
  'https://www.linkedin.com/in/seldon-stone-b9836546/';
export const GITHUB_URL = 'https://github.com/SysSU';

export const NAV_ITEMS: readonly NavItem[] = [
  {
    href: '/#capabilities',
    desktopLabel: '01 CAPABILITIES',
    mobileLabel: 'Skills',
  },
  {
    href: '/#projects',
    desktopLabel: '02 PROJECTS',
    mobileLabel: 'Projects',
  },
  {
    href: '/#experience',
    desktopLabel: '03 EXPERIENCE',
    mobileLabel: 'Roles',
  },
  {
    href: '/#approach',
    desktopLabel: '04 APPROACH',
    mobileLabel: 'AI QA',
  },
  {
    href: '/#contact',
    desktopLabel: '05 CONTACT',
    mobileLabel: 'Contact',
  },
  {
    href: '/blog',
    desktopLabel: '06 BLOG',
    mobileLabel: 'Blog',
  },
];

export const HERO_METRICS: readonly HeroMetric[] = [
  { label: 'EXP', value: '14+ Years', emphasized: true },
  { label: 'BASE', value: 'Redding, CA' },
  { label: 'ROLES', value: 'Remote & Local' },
];

export const CAPABILITY_TABS: readonly CapabilityTab[] = [
  { id: 'tab-all', filter: 'all', label: 'All (05)' },
  { id: 'tab-automation', filter: 'automation', label: 'Automation' },
  { id: 'tab-strategy', filter: 'strategy', label: 'Strategy & AI' },
  { id: 'tab-leadership', filter: 'leadership', label: 'Leadership' },
];

export const CAPABILITIES: readonly CapabilityItem[] = [
  {
    index: '01',
    category: 'automation',
    focus: 'AUTOMATION',
    title: 'Test Automation',
    scope:
      'Playwright, TypeScript, JavaScript, end-to-end regression, and API testing.',
  },
  {
    index: '02',
    category: 'strategy',
    focus: 'STRATEGY',
    title: 'Test Strategy',
    scope:
      'Risk-based coverage, test planning, exploratory testing, and release readiness.',
  },
  {
    index: '03',
    category: 'automation',
    focus: 'SYSTEMS',
    title: 'Integration Testing',
    scope:
      'Cross-system workflows, configuration-dependent behavior, and data synchronization.',
  },
  {
    index: '04',
    category: 'leadership',
    focus: 'TEAM OPS',
    title: 'QA Leadership',
    scope:
      'Prioritizing QA work, mentoring engineers, and collaborating with development and product teams.',
  },
  {
    index: '05',
    category: 'strategy',
    focus: 'WORKFLOWS',
    title: 'AI-Assisted QA',
    scope:
      'Using AI to support workflow documentation, test planning, test development, and execution, with independent verification.',
  },
];

export const CORE_TOOLING: readonly string[] = [
  'Playwright',
  'TypeScript',
  'JavaScript',
  'Postman',
  'k6',
  'Jira',
  'Xray',
];

export const PROJECTS: readonly ProjectItem[] = [
  {
    indexLabel: '01 // API TEST AUTOMATION',
    repoLabel: 'REPO 01',
    title: 'Swagger to Playwright API Helpers',
    summary:
      'Generate TypeScript API helper classes for Playwright from a Swagger specification, reducing repetitive API request setup.',
    highlights: [
      'Generates helper classes with methods for API endpoints.',
      'Organizes helpers into admin and non-admin endpoints.',
      'Documents integration with Playwright API request contexts.',
    ],
    tags: ['TypeScript', 'Playwright', 'Swagger'],
    repoUrl: 'https://github.com/SysSU/swagger-to-playwright-api-helpers',
  },
  {
    indexLabel: '02 // PERFORMANCE TESTING',
    repoLabel: 'REPO 02',
    title: 'k6 Performance Testing Boilerplate',
    summary:
      'A TypeScript-oriented starting point for organizing, building, and running k6 performance tests.',
    highlights: [
      'Includes build and test commands, linting, and formatting.',
      'Supports environment configuration through dotenv.',
      'Centralizes HTTP behavior through a reusable helper.',
    ],
    attribution: 'Adapted from Grafana’s k6 TypeScript template.',
    tags: ['k6', 'TypeScript', 'Performance Testing'],
    repoUrl: 'https://github.com/SysSU/k6-boilerplate',
  },
  {
    indexLabel: '03 // BROWSER TEST AUTOMATION',
    repoLabel: 'REPO 03',
    title: 'Cypress Testing Boilerplate',
    summary:
      'A Cypress and TypeScript starter framework with an organized test structure and consistent coding standards.',
    highlights: [
      'Includes an example end-to-end test.',
      'Supports interactive and command-line test execution.',
      'Uses ESLint and Prettier for code consistency.',
    ],
    tags: ['Cypress', 'TypeScript', 'ESLint'],
    repoUrl: 'https://github.com/SysSU/cypress-fe-testing-biolerplate',
  },
  {
    indexLabel: '04 // CONTEXT ENGINEERING',
    repoLabel: 'REPO 04',
    title: 'AI App Context',
    summary:
      'A collection of structured prompts, documentation, and validation patterns for AI-assisted TypeScript, Next.js, and Node.js development.',
    highlights: [
      'Provides Product Requirement Prompt templates.',
      'Includes Claude Code commands and framework-specific guidance.',
      'Organizes validation around syntax, tests, integration, and build checks.',
    ],
    attribution: 'Adapted from Wirasm’s PRPs-agentic-eng.',
    tags: ['Context Engineering', 'Claude Code', 'TypeScript'],
    repoUrl: 'https://github.com/SysSU/ai-app-context',
  },
  {
    indexLabel: '05 // AGENT SKILLS & DOCUMENTATION',
    repoLabel: 'REPO 05',
    title: 'Documentation Quality',
    summary:
      'A vendor-neutral agent skill for creating evidence-based documents and maintaining coherent knowledge systems.',
    highlights: [
      'Guides document creation, maintenance, and review.',
      'Checks for conflicting, duplicated, or stale information.',
      'Includes a Python validator for skill structure, links, examples, and hook behavior.',
    ],
    tags: ['Agent Skills', 'Documentation QA', 'Python'],
    repoUrl: 'https://github.com/SysSU/documentation-quality',
    fullWidthOnDesktop: true,
  },
];

export const EXPERIENCE: readonly ExperienceItem[] = [
  {
    company: 'Second Nature',
    period: 'JULY 2024–DECEMBER 5, 2026',
    primaryRole: 'Quality Assurance Engineer',
    highlights: [
      'Tested Lease Guide, Benefits Manager, and Move Guide.',
      'Tested property accounting integrations and data synchronization with Rentvine, Propertyware, and AppFolio.',
      'Built Playwright end-to-end regression tests for critical workflows.',
      'Developed agentic QA workflows for test planning and execution, independently verifying results against actual application behavior.',
    ],
  },
  {
    company: 'TheoremOne',
    period: 'MAY 2020–OCTOBER 2023',
    primaryRole: 'Lead Quality Assurance Engineer | February–October 2023',
    secondaryRole: 'Software Automation Engineer | May 2020–February 2023',
    highlights: [
      'Supported a banking client through test strategy and QA leadership.',
      'Prioritized QA activities within an Agile team.',
      'Used AI-assisted coding tools to help develop automated tests.',
    ],
  },
  {
    company: 'Community Brands',
    period: 'DECEMBER 2016–MAY 2020',
    primaryRole: 'Senior Quality Analyst | March 2019–May 2020',
    secondaryRole:
      'Software Quality Assurance Engineer | December 2016–March 2019',
    highlights: [
      'Tested web, mobile, and API workflows for conference and trade-show applications.',
    ],
  },
  {
    company: 'Shasta QA',
    period: 'NOVEMBER 2011–DECEMBER 2016',
    primaryRole: 'Senior Quality Engineer with Scripting Emphasis',
    highlights: [
      'Tested APIs and user interfaces for medical equipment and software for other client industries.',
    ],
  },
  {
    company: 'US Army',
    period: 'SEPTEMBER 2005–SEPTEMBER 2009',
    primaryRole: 'Special Electronic Device Repairer',
    highlights: [
      'Performed and supervised maintenance and repair of electronic, computing, and telecommunications equipment.',
    ],
  },
];

export const CONTACT_CHANNELS: readonly ContactChannel[] = [
  {
    label: 'Email',
    value: 'sel@syssu.com',
    href: CONTACT_EMAIL,
    external: false,
  },
  {
    label: 'LinkedIn',
    value: 'Vernon (Seldon) Stone',
    href: LINKEDIN_URL,
    external: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/SysSU',
    href: GITHUB_URL,
    external: true,
  },
];

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  brandLabel: 'SYSSU.COM',
  headerStatusText: 'OPEN TO SENIOR QA, SDET & LEAD ROLES',
  primaryCtaLabel: 'Discuss a Role',
  primaryCtaUrl: CONTACT_EMAIL,
  linkedinUrl: LINKEDIN_URL,
  githubUrl: GITHUB_URL,
  heroEyebrow: 'SENIOR QA AUTOMATION ENGINEER | QA LEAD | AI-ASSISTED TESTING',
  heroHeadline: 'Test automation. Quality leadership. AI-assisted QA.',
  heroBio:
    'I’m Vernon Stone. Most teams know me as Seldon. I bring over 14 years of experience in software quality assurance, combining hands-on automation, test strategy, and team leadership across web, mobile, APIs, and complex integrations.',
  profileName: 'VERNON (SELDON) STONE',
  profileSpecBadge: 'SPEC: 14+ YRS',
  profileRoleLabel: 'SENIOR QA LEAD',
  profileLocationLabel: 'REDDING, CALIFORNIA',
  portraitImageUrl: null,
  portraitImageAlt: 'Vernon (Seldon) Stone',
  heroMetrics: HERO_METRICS,
  coreTooling: CORE_TOOLING,
  approachHeading: 'Structured context, verified against the app.',
  approachParagraphs: [
    'At Second Nature, I worked with AI to document application and property-accounting integration workflows that weren’t explicit in existing test cases. Adding system behavior, configuration rules, and expected outcomes to the repository gave AI better context and helped it write more accurate test cases.',
    'AI accelerates documentation, test planning, and test authoring, but AI output is never trusted on its own. Every generated test and result is independently verified against actual application behavior.',
  ],
  workflowImageUrl: null,
  workflowImageAlt:
    'Futuristic isometric technical illustration of the three-stage AI-assisted QA workflow: 01 Context into 02 AI Authoring into 03 Verified',
  contactLocationLabel: 'REMOTE & REDDING, CA',
  contactChannels: CONTACT_CHANNELS,
  resumePhone: null,
  footerName: 'VERNON (SELDON) STONE',
  footerLocation: 'REDDING, CALIFORNIA',
  footerExperienceLabel: '14+ YEARS EXPERIENCE',
};

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  siteSettings: DEFAULT_SITE_SETTINGS,
  capabilities: CAPABILITIES,
  projects: PROJECTS,
  experience: EXPERIENCE,
};
