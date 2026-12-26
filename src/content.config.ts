import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { filters } from './data/portfolio';

const categories = filters.map(({ category }) => category).filter(category => category !== 'todos');
const text = z.string().trim().min(1);

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: z.object({
    category: z.enum(categories),
    image: text,
    imageFit: z.enum(['cover', 'contain']).default('cover'),
    alt: text,
    meta: text,
    title: text,
    description: text,
    href: text,
    linkLabel: text,
    icon: z.enum(['arrow_forward', 'north_east', 'chat']),
    publishedAt: z.coerce.date().optional(),
    detail: z.object({
      slug: text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
      website: z.url({ protocol: /^https?$/ }).optional(),
      location: text.optional(),
      duration: text.optional(),
      service: text,
      mode: text.optional(),
      summary: text,
      image: text,
      alt: text,
    }).optional(),
  }),
});

export const collections = { projects };
