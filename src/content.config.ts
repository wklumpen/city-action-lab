import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const team = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/team' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      credentials: z.string().optional(),
      // Used in "Connect with <shortName> on LinkedIn".
      shortName: z.string(),
      // Position on the Team page, lowest first.
      order: z.number(),
      photo: image().optional(),
      // One-paragraph bio shown on the Team page.
      summary: z.string(),
      focus: z.array(z.string()),
      linkedin: z.url().optional(),
      website: z.url().optional(),
      // Drafts get no page and are left off the Team page.
      draft: z.boolean().default(false),
    }),
});

export const collections = { team };
