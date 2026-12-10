export const experienceSchema = {
  name: 'experience',
  title: 'Experience',
  type: 'document',
  fields: [
    {
      name: 'company',
      title: 'Company',
      type: 'string',
      validation: (rule) => rule.required(),
    },
    {
      name: 'period',
      title: 'Period',
      type: 'string',
      description: 'e.g. JULY 2024–DECEMBER 5, 2026',
      validation: (rule) => rule.required(),
    },
    {
      name: 'isCurrent',
      title: 'Current Role',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'primaryRole',
      title: 'Primary Role',
      type: 'string',
      validation: (rule) => rule.required(),
    },
    {
      name: 'secondaryRole',
      title: 'Secondary Role',
      type: 'string',
    },
    {
      name: 'highlights',
      title: 'Highlights',
      type: 'array',
      of: [{ type: 'string' }],
      validation: (rule) => rule.required().min(1),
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
      title: 'company',
      subtitle: 'period',
    },
  },
};
