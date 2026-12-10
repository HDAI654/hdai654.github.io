import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import profile from './data/profile.json';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    category: z.string().default('Engineering'),
    author: z.string().default(profile.name),
    draft: z.boolean().default(false),
    cover: z.string().optional(),
    canonicalUrl: z.string().url().optional()
  })
});

export const collections = { blog };
