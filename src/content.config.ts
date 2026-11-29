import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const categories = ['רשלנות רפואית', 'ייפוי כוח מתמשך', 'סיעוד', 'זכויות חולי סרטן'] as const;

const posts = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/posts' }),
  schema: z.object({
    /** Page H1 (generic, without the main keyword) */
    title: z.string(),
    /** <title> tag, up to ~60 chars */
    seoTitle: z.string(),
    /** meta description, 140-155 chars */
    description: z.string(),
    /** 1-2 sentences for the blog index card */
    excerpt: z.string(),
    /** Exact old-site URL path, e.g. "/מאמרים/הסכמה-מדעת/" */
    path: z.string().startsWith('/').endsWith('/'),
    category: z.enum(categories),
    /** 40-60 word direct answer, shown in the answer box at the top */
    answer: z.string(),
    /** hero subtitle */
    lead: z.string(),
    updated: z.coerce.date(),
    minutes: z.number().int().positive(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).min(3).max(5),
    /** sort order inside the blog index (lower first) */
    order: z.number().default(50),
  }),
});

export const collections = { posts };
