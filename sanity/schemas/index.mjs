import { capabilitySchema } from './capability.mjs';
import { experienceSchema } from './experience.mjs';
import { postSchema } from './post.mjs';
import { projectSchema } from './project.mjs';
import { siteSettingsSchema } from './siteSettings.mjs';

export const schemaTypes = [
  siteSettingsSchema,
  capabilitySchema,
  projectSchema,
  experienceSchema,
  postSchema,
];
