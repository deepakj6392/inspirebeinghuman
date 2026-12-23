import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const reflections = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reflections' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(165),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['Consciousness', 'Awareness', 'Life']),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    quote: z.string().optional(),
    author: z.string().default('Inspirebeinghuman'),
  }),
});

export const collections = { reflections };
