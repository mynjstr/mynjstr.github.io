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
    stack: z.array(z.string()).min(1),
    finding: z.string().min(1),
    contribution: z.string().min(1),
    summary: z.string().min(1),
    noteTitle: z.string().min(1),
  }),
});

export const collections = { projects };
