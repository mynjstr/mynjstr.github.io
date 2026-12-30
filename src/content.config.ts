import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    order: z.number().int().positive(),
    title: z.string().min(1),
    field: z.string().min(1),
    meta: z.string(),
    cover: z.string().regex(/^[a-z0-9-]+\.webp$/),
    width: z.number().int().positive(),
    height: z.number().int().positive(),
    focal: z.number().min(0).max(100).default(50),
    summary: z.string().min(1),
    noteTitle: z.string().min(1),
  }),
});

export const collections = { projects };
