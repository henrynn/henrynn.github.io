import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    lang: z.enum(['zh', 'en']).default('zh'),
    topic: z.enum(['agent', 'audio', 'video', 'llm', 'azure', 'hardware', 'notes']),
  }),
});

export const collections = { writing };
