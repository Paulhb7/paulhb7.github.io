import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One file per language: src/content/blog/<lang>/<slug>.md. The same slug in both folders links the translations.
const blog = defineCollection({
  loader: glob({ pattern: '*/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    related: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    video: z.object({ src: z.string(), poster: z.string() }).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
