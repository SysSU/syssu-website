export const siteSettingsSchema = {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    {
      name: 'brandLabel',
      title: 'Brand Label',
      type: 'string',
      initialValue: 'SYSSU.COM',
      validation: (rule) => rule.required(),
    },
    {
      name: 'headerStatusText',
      title: 'Header Status Text',
      type: 'string',
      initialValue: 'OPEN TO SENIOR QA, SDET & LEAD ROLES',
      validation: (rule) => rule.required(),
    },
    {
      name: 'primaryCtaLabel',
      title: 'Primary CTA Label',
      type: 'string',
      initialValue: 'Discuss a Role',
      validation: (rule) => rule.required(),
    },
    {
      name: 'primaryCtaUrl',
      title: 'Primary CTA URL',
      type: 'string',
      description: 'Email mailto link or URL for the primary contact CTA.',
      initialValue: 'mailto:sel@syssu.com',
      validation: (rule) => rule.required(),
    },
    {
      name: 'linkedinUrl',
      title: 'LinkedIn URL',
      type: 'url',
      validation: (rule) => rule.required(),
    },
    {
      name: 'githubUrl',
      title: 'GitHub URL',
      type: 'url',
      validation: (rule) => rule.required(),
    },
    {
      name: 'heroEyebrow',
      title: 'Hero Eyebrow',
      type: 'string',
      validation: (rule) => rule.required(),
    },
    {
      name: 'heroHeadline',
      title: 'Hero Headline',
      type: 'string',
      validation: (rule) => rule.required(),
    },
    {
      name: 'heroBio',
      title: 'Hero Bio',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required(),
    },
    {
      name: 'profileName',
      title: 'Profile Card Name',
      type: 'string',
      validation: (rule) => rule.required(),
    },
    {
      name: 'profileSpecBadge',
      title: 'Profile Card Spec Badge',
      type: 'string',
      validation: (rule) => rule.required(),
    },
    {
      name: 'profileRoleLabel',
      title: 'Profile Card Role Label',
      type: 'string',
      validation: (rule) => rule.required(),
    },
    {
      name: 'profileLocationLabel',
      title: 'Profile Card Location Label',
      type: 'string',
      validation: (rule) => rule.required(),
    },
    {
      name: 'portraitImage',
      title: 'Portrait Image',
      type: 'image',
      options: { hotspot: true },
      fields: [
        {
          name: 'alt',
          title: 'Alternative Text',
          type: 'string',
          validation: (rule) => rule.required(),
        },
      ],
    },
    {
      name: 'heroMetrics',
      title: 'Hero Metrics',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'heroMetric',
          fields: [
            {
              name: 'label',
              title: 'Label',
              type: 'string',
              validation: (rule) => rule.required(),
            },
            {
              name: 'value',
              title: 'Value',
              type: 'string',
              validation: (rule) => rule.required(),
            },
            {
              name: 'emphasized',
              title: 'Emphasized (Emerald Accent)',
              type: 'boolean',
              initialValue: false,
            },
          ],
        },
      ],
    },
    {
      name: 'coreTooling',
      title: 'Core Tooling & Stack',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'approachHeading',
      title: 'Approach Section Heading',
      type: 'string',
      validation: (rule) => rule.required(),
    },
    {
      name: 'approachParagraphs',
      title: 'Approach Section Paragraphs',
      type: 'array',
      of: [{ type: 'text', rows: 3 }],
    },
    {
      name: 'workflowImage',
      title: 'Workflow Illustration Image',
      type: 'image',
      options: { hotspot: true },
      fields: [
        {
          name: 'alt',
          title: 'Alternative Text',
          type: 'string',
          validation: (rule) => rule.required(),
        },
      ],
    },
    {
      name: 'contactLocationLabel',
      title: 'Contact Location Label',
      type: 'string',
      initialValue: 'REMOTE & REDDING, CA',
    },
    {
      name: 'contactChannels',
      title: 'Contact Channels',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'contactChannel',
          fields: [
            {
              name: 'label',
              title: 'Label',
              type: 'string',
              validation: (rule) => rule.required(),
            },
            {
              name: 'value',
              title: 'Display Value',
              type: 'string',
              validation: (rule) => rule.required(),
            },
            {
              name: 'href',
              title: 'URL or mailto Link',
              type: 'string',
              validation: (rule) => rule.required(),
            },
            {
              name: 'external',
              title: 'Open in New Tab',
              type: 'boolean',
              initialValue: true,
            },
          ],
        },
      ],
    },
    {
      name: 'resumePhone',
      title: 'Resume Phone Number',
      type: 'string',
      description:
        'Optional phone number included only under Contact in the downloaded PDF resume. Never displayed on the website.',
    },
    {
      name: 'footerName',
      title: 'Footer Name',
      type: 'string',
      initialValue: 'VERNON (SELDON) STONE',
    },
    {
      name: 'footerLocation',
      title: 'Footer Location',
      type: 'string',
      initialValue: 'REDDING, CALIFORNIA',
    },
    {
      name: 'footerExperienceLabel',
      title: 'Footer Experience Label',
      type: 'string',
      initialValue: '14+ YEARS EXPERIENCE',
    },
  ],
  preview: {
    prepare() {
      return { title: 'Site Settings' };
    },
  },
};
