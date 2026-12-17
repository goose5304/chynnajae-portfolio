import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
export const collections = {
  projects: defineCollection({
    loader: glob({pattern: '*.md', base: './src/data/projects'}),
    schema: z.object({
      order: z.number(), title: z.string(), type: z.string(), status: z.string(),
      cover: z.string(), alt: z.string(), coverCaption: z.string().default('Illustrative concept view'),
      sheetCover: z.boolean().default(false),
      sheets: z.array(z.object({
        title: z.string(), preview: z.string(), caption: z.string(), file: z.string().optional()
      })).default([]),
      role: z.string().optional(), location: z.string().optional(), year: z.number().optional(), team: z.string().optional()
    })
  })
};
