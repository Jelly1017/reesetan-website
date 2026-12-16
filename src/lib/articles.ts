// Insights queries. List pages, article URLs, and the sitemap all go through
// these helpers so a future pubDate cannot leak into one surface and not another.
// There is no RSS feed. A feed added later must use getLiveArticles too.

import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { isPublished } from './publish';

export type ArticleLocale = 'en' | 'zh';
export type ArticleEntry = CollectionEntry<'articles-en'> | CollectionEntry<'articles-zh'>;

/**
 * Insight routes are rendered on each request (the site uses server output).
 * Do not cache them: a response saved before midnight in Kuala Lumpur would
 * hide a post that has just gone live.
 */
export const INSIGHTS_CACHE_CONTROL = 'private, no-cache, no-store';

export function articleSlug(id: string): string {
  return id.replace(/\.md$/, '');
}

export function articlePath(locale: ArticleLocale, slug: string): string {
  return locale === 'en' ? `/insights/${slug}` : `/zh/insights/${slug}`;
}

export function insightsIndexPath(locale: ArticleLocale): string {
  return locale === 'en' ? '/insights' : '/zh/insights';
}

function collectionFor(locale: ArticleLocale) {
  return locale === 'en' ? ('articles-en' as const) : ('articles-zh' as const);
}

export async function getArticleEntry(locale: ArticleLocale, slug: string): Promise<ArticleEntry | undefined> {
  const collection = collectionFor(locale);
  return (await getEntry(collection, `${slug}.md`)) ?? (await getEntry(collection, slug)) ?? undefined;
}

export async function getLiveArticle(
  locale: ArticleLocale,
  slug: string,
  now = new Date(),
): Promise<ArticleEntry | undefined> {
  const article = await getArticleEntry(locale, slug);
  if (!article || !isPublished(article.data.pubDate, now)) return undefined;
  return article;
}

export async function getLiveArticles(locale: ArticleLocale, now = new Date()): Promise<ArticleEntry[]> {
  const all = await getCollection(collectionFor(locale));
  return all
    .filter((article) => isPublished(article.data.pubDate, now))
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

/** Path of the other language, only when that version is already public. */
export async function livePairPath(
  locale: ArticleLocale,
  slug: string,
  now = new Date(),
): Promise<string | undefined> {
  const other: ArticleLocale = locale === 'en' ? 'zh' : 'en';
  const pair = await getLiveArticle(other, slug, now);
  if (!pair) return undefined;
  return articlePath(other, slug);
}
