export const capabilitySchema = {
  name: 'capability',
  title: 'Capability',
  type: 'document',
  fields: [
    {
      name: 'index',
      title: 'Index',
      type: 'string',
      description: 'Two-digit display index, e.g. 01.',
      validation: (rule) => rule.required(),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Automation', value: 'automation' },
          { title: 'Strategy & AI', value: 'strategy' },
          { title: 'Leadership', value: 'leadership' },
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    },
    {
      name: 'focus',
      title: 'Focus Label',
      type: 'string',
      description: 'Short uppercase focus tag, e.g. AUTOMATION.',
      validation: (rule) => rule.required(),
    },
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    },
    {
      name: 'scope',
      title: 'Scope & Practice',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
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
      subtitle: 'index',
    },
    prepare({ title, subtitle }) {
      return {
        title: title ?? 'Untitled Capability',
        subtitle: subtitle ? `IDX ${subtitle}` : undefined,
      };
    },
  },
};
