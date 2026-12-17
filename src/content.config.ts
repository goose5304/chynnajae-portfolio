import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const image = z.object({ src: z.string(), caption: z.string() });
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/data/projects' }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    type: z.string(),
    cover: z.string(),
    titlePlate: z.boolean().optional(),
    alt: z.string(),
    location: z.string().optional(),
    course: z.string().optional(),
    year: z.string().optional(),
    team: z.string().optional(),
    sections: z.array(z.object({
      title: z.string(),
      images: z.array(image)
    }))
  })
});

export const collections = { projects };
