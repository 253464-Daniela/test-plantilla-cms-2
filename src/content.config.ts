import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    date: z.coerce.string(),
    author: z.string().default('Equipo CMS'),
    category: z.string().default('General'),
    tags: z.array(z.string()).default([]),
    seoTitle: z.string().optional(),
    seoDesc: z.string().optional(),
    excerpt: z.string().optional(),
    status: z.string().default('published'),
    coverImage: z.string().optional(),
  }),
});

export const collections = { posts };
