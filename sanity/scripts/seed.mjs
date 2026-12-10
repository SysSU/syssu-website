import { createClient } from '@sanity/client';

const DEFAULT_API_VERSION = '2025-01-01';

const SITE_SETTINGS_DOC = {
  _id: 'siteSettings',
  _type: 'siteSettings',
  brandLabel: 'SYSSU.COM',
  headerStatusText: 'OPEN TO SENIOR QA, SDET & LEAD ROLES',
  primaryCtaLabel: 'Discuss a Role',
  primaryCtaUrl: 'mailto:sel@syssu.com',
  linkedinUrl: 'https://www.linkedin.com/in/seldon-stone-b9836546/',
  githubUrl: 'https://github.com/SysSU',
  heroEyebrow: 'SENIOR QA AUTOMATION ENGINEER | QA LEAD | AI-ASSISTED TESTING',
  heroHeadline: 'Test automation. Quality leadership. AI-assisted QA.',
  heroBio:
    'I’m Vernon Stone. Most teams know me as Seldon. I bring over 14 years of experience in software quality assurance, combining hands-on automation, test strategy, and team leadership across web, mobile, APIs, and complex integrations.',
  profileName: 'VERNON (SELDON) STONE',
  profileSpecBadge: 'SPEC: 14+ YRS',
  profileRoleLabel: 'SENIOR QA LEAD',
  profileLocationLabel: 'REDDING, CALIFORNIA',
  heroMetrics: [
    { _key: 'exp', label: 'EXP', value: '14+ Years', emphasized: true },
    { _key: 'base', label: 'BASE', value: 'Redding, CA', emphasized: false },
    {
      _key: 'roles',
      label: 'ROLES',
      value: 'Remote & Local',
      emphasized: false,
    },
  ],
  coreTooling: [
    'Playwright',
    'TypeScript',
    'JavaScript',
    'Postman',
    'k6',
    'Jira',
    'Xray',
  ],
  approachHeading: 'Structured context, verified against the app.',
  approachParagraphs: [
    'At Second Nature, I worked with AI to document application and property-accounting integration workflows that weren’t explicit in existing test cases. Adding system behavior, configuration rules, and expected outcomes to the repository gave AI better context and helped it write more accurate test cases.',
    'AI accelerates documentation, test planning, and test authoring, but AI output is never trusted on its own. Every generated test and result is independently verified against actual application behavior.',
  ],
  contactLocationLabel: 'REMOTE & REDDING, CA',
  contactChannels: [
    {
      _key: 'email',
      label: 'Email',
      value: 'sel@syssu.com',
      href: 'mailto:sel@syssu.com',
      external: false,
    },
    {
      _key: 'linkedin',
      label: 'LinkedIn',
      value: 'Vernon (Seldon) Stone',
      href: 'https://www.linkedin.com/in/seldon-stone-b9836546/',
      external: true,
    },
    {
      _key: 'github',
      label: 'GitHub',
      value: 'github.com/SysSU',
      href: 'https://github.com/SysSU',
      external: true,
    },
  ],
  footerName: 'VERNON (SELDON) STONE',
  footerLocation: 'REDDING, CALIFORNIA',
  footerExperienceLabel: '14+ YEARS EXPERIENCE',
};

const CAPABILITY_DOCS = [
  {
    _id: 'capability-01',
    _type: 'capability',
    index: '01',
    category: 'automation',
    focus: 'AUTOMATION',
    title: 'Test Automation',
    scope:
      'Playwright, TypeScript, JavaScript, end-to-end regression, and API testing.',
    order: 1,
  },
  {
    _id: 'capability-02',
    _type: 'capability',
    index: '02',
    category: 'strategy',
    focus: 'STRATEGY',
    title: 'Test Strategy',
    scope:
      'Risk-based coverage, test planning, exploratory testing, and release readiness.',
    order: 2,
  },
  {
    _id: 'capability-03',
    _type: 'capability',
    index: '03',
    category: 'automation',
    focus: 'SYSTEMS',
    title: 'Integration Testing',
    scope:
      'Cross-system workflows, configuration-dependent behavior, and data synchronization.',
    order: 3,
  },
  {
    _id: 'capability-04',
    _type: 'capability',
    index: '04',
    category: 'leadership',
    focus: 'TEAM OPS',
    title: 'QA Leadership',
    scope:
      'Prioritizing QA work, mentoring engineers, and collaborating with development and product teams.',
    order: 4,
  },
  {
    _id: 'capability-05',
    _type: 'capability',
    index: '05',
    category: 'strategy',
    focus: 'WORKFLOWS',
    title: 'AI-Assisted QA',
    scope:
      'Using AI to support workflow documentation, test planning, test development, and execution, with independent verification.',
    order: 5,
  },
];

const PROJECT_DOCS = [
  {
    _id: 'project-01',
    _type: 'project',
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
    fullWidthOnDesktop: false,
    order: 1,
  },
  {
    _id: 'project-02',
    _type: 'project',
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
    fullWidthOnDesktop: false,
    order: 2,
  },
  {
    _id: 'project-03',
    _type: 'project',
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
    fullWidthOnDesktop: false,
    order: 3,
  },
  {
    _id: 'project-04',
    _type: 'project',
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
    fullWidthOnDesktop: false,
    order: 4,
  },
  {
    _id: 'project-05',
    _type: 'project',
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
    order: 5,
  },
];

const EXPERIENCE_DOCS = [
  {
    _id: 'experience-01',
    _type: 'experience',
    company: 'Second Nature',
    period: 'JULY 2024–DECEMBER 5, 2026',
    isCurrent: false,
    primaryRole: 'Quality Assurance Engineer',
    highlights: [
      'Tested Lease Guide, Benefits Manager, and Move Guide.',
      'Tested property accounting integrations and data synchronization with Rentvine, Propertyware, and AppFolio.',
      'Built Playwright end-to-end regression tests for critical workflows.',
      'Developed agentic QA workflows for test planning and execution, independently verifying results against actual application behavior.',
    ],
    order: 1,
  },
  {
    _id: 'experience-02',
    _type: 'experience',
    company: 'TheoremOne',
    period: 'MAY 2020–OCTOBER 2023',
    isCurrent: false,
    primaryRole: 'Lead Quality Assurance Engineer | February–October 2023',
    secondaryRole: 'Software Automation Engineer | May 2020–February 2023',
    highlights: [
      'Supported a banking client through test strategy and QA leadership.',
      'Prioritized QA activities within an Agile team.',
      'Used AI-assisted coding tools to help develop automated tests.',
    ],
    order: 2,
  },
  {
    _id: 'experience-03',
    _type: 'experience',
    company: 'Community Brands',
    period: 'DECEMBER 2016–MAY 2020',
    isCurrent: false,
    primaryRole: 'Senior Quality Analyst | March 2019–May 2020',
    secondaryRole:
      'Software Quality Assurance Engineer | December 2016–March 2019',
    highlights: [
      'Tested web, mobile, and API workflows for conference and trade-show applications.',
    ],
    order: 3,
  },
  {
    _id: 'experience-04',
    _type: 'experience',
    company: 'Shasta QA',
    period: 'NOVEMBER 2011–DECEMBER 2016',
    isCurrent: false,
    primaryRole: 'Senior Quality Engineer with Scripting Emphasis',
    highlights: [
      'Tested APIs and user interfaces for medical equipment and software for other client industries.',
    ],
    order: 4,
  },
  {
    _id: 'experience-05',
    _type: 'experience',
    company: 'US Army',
    period: 'SEPTEMBER 2005–SEPTEMBER 2009',
    isCurrent: false,
    primaryRole: 'Special Electronic Device Repairer',
    highlights: [
      'Performed and supervised maintenance and repair of electronic, computing, and telecommunications equipment.',
    ],
    order: 5,
  },
];

function getSeedConfig() {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production';
  const apiVersion =
    process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? DEFAULT_API_VERSION;
  const token = process.env.SANITY_API_WRITE_TOKEN;

  if (!projectId || !token) {
    throw new Error(
      'Missing required environment variables: NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN.'
    );
  }

  return { projectId, dataset, apiVersion, token };
}

async function seed() {
  const documents = [
    SITE_SETTINGS_DOC,
    ...CAPABILITY_DOCS,
    ...PROJECT_DOCS,
    ...EXPERIENCE_DOCS,
  ];

  if (process.argv.includes('--ndjson')) {
    for (const doc of documents) {
      console.log(JSON.stringify(doc));
    }
    return;
  }

  const config = getSeedConfig();
  const client = createClient({
    ...config,
    useCdn: false,
  });

  const transaction = client.transaction();
  for (const doc of documents) {
    transaction.createOrReplace(doc);
  }

  await transaction.commit();
  console.log(
    `Seeded ${documents.length} portfolio documents into ${config.projectId}/${config.dataset}.`
  );
}

seed().catch((error) => {
  console.error('Sanity seed failed:', error);
  process.exit(1);
});
