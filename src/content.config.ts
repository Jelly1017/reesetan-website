// src/content.config.ts
// Astro 5 content layer — two collections, one per locale.
// Files in src/content/en/*.md feed /insights; files in src/content/zh/*.md feed /zh/insights.
// The same filename in both folders is one article pair (shared URL slug).

import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { parsePublishDate } from './lib/publish';

function optionalPublishDate() {
  return z.preprocess((value) => {
    if (value == null || value === '') return undefined;
    return parsePublishDate(value);
  }, z.date().optional());
}

function articleSchema() {
  return z
    .object({
      title: z.string(),
      description: z.string(),
      pubDate: optionalPublishDate(),
      // Older posts use `date`. New posts should use `pubDate`. Either one is enough.
      date: optionalPublishDate(),
      updatedDate: optionalPublishDate(),
      tags: z.array(z.string()).default([]),
      youtubeId: z
        .string()
        .trim()
        .regex(/^[A-Za-z0-9_-]{11}$/, 'youtubeId must be the 11-character YouTube video id, not a full URL')
        .optional(),
      author: z.string(),
      authorRole: z.string(),
      keywords: z.array(z.string()).optional().default([]),
      canonical: z.string().url().optional(),
      excerpt: z.string().optional(),
    })
    .superRefine((data, ctx) => {
      if (!data.pubDate && !data.date) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Add pubDate (or date) as YYYY-MM-DD. The article goes live at 00:00 Asia/Kuala_Lumpur on that day.',
          path: ['pubDate'],
        });
      }
    })
    .transform((data) => {
      const pubDate = data.pubDate ?? data.date;
      if (!pubDate) throw new Error('pubDate is required');
      return {
        title: data.title,
        description: data.description,
        pubDate,
        date: pubDate,
        updatedDate: data.updatedDate ?? pubDate,
        tags: data.tags,
        youtubeId: data.youtubeId,
        author: data.author,
        authorRole: data.authorRole,
        keywords: data.keywords,
        canonical: data.canonical,
        excerpt: data.excerpt,
      };
    });
}

const articlesEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/en' }),
  schema: articleSchema(),
});

const articlesZh = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/zh' }),
  schema: articleSchema(),
});

export const collections = {
  'articles-en': articlesEn,
  'articles-zh': articlesZh,
};
