export const projectSchema = {
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    {
      name: 'indexLabel',
      title: 'Index Label',
      type: 'string',
      description: 'e.g. 01 // API TEST AUTOMATION',
      validation: (rule) => rule.required(),
    },
    {
      name: 'repoLabel',
      title: 'Repository Label',
      type: 'string',
      description: 'e.g. REPO 01',
      validation: (rule) => rule.required(),
    },
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    },
    {
      name: 'summary',
      title: 'Summary',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    },
    {
      name: 'highlights',
      title: 'Highlights',
      type: 'array',
      of: [{ type: 'string' }],
      validation: (rule) => rule.required().min(1),
    },
    {
      name: 'attribution',
      title: 'Attribution',
      type: 'string',
    },
    {
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }],
      validation: (rule) => rule.required().min(1),
    },
    {
      name: 'repoUrl',
      title: 'Repository URL',
      type: 'url',
      validation: (rule) => rule.required(),
    },
    {
      name: 'fullWidthOnDesktop',
      title: 'Full Width on Desktop',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      validation: (rule) => rule.required().integer().min(0),
    },
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'repoLabel',
    },
  },
};
