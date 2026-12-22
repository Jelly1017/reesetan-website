// src/pages/sitemap.xml.ts
// Sitemap includes only articles that are already public in Asia/Kuala_Lumpur.
// Rendered per request (not baked at build) so a post appears here at 00:00
// on its pubDate without a new deploy.
import type { APIRoute } from 'astro';
import { SERVICE_PATHS } from '../lib/services';
import { articleSlug, getLiveArticles, INSIGHTS_CACHE_CONTROL } from '../lib/articles';
import { publishDay } from '../lib/publish';

export const prerender = false;

const SITE = 'https://www.reesetan.com';
const SERVICES_UPDATED = '2026-11-29';
const NEW_LANDING_UPDATED = '2026-12-19';
const LEGAL_UPDATED = '2026-12-01';
const COURSE_UPDATED = '2026-12-19';
const NEW_LANDING_PATHS = new Set([
  '/ai-video-editing-workshop-malaysia',
  '/hrdc-claimable-ai-training-malaysia',
]);
const COURSE_UPDATED_PATHS = new Set([
  '/training',
  '/ai-training-real-estate-agents',
]);

const day = (d: Date) => publishDay(d);

type Entry = { loc: string; lastmod: string; en?: string; zh?: string };

export const GET: APIRoute = async () => {
  const en = await getLiveArticles('en');
  const zh = await getLiveArticles('zh');
  const enSlugs = new Set(en.map((a) => articleSlug(a.id)));
  const zhSlugs = new Set(zh.map((a) => articleSlug(a.id)));
  const published = [...en, ...zh];
  const newest = published.length
    ? day(published.reduce((m, a) => (a.data.updatedDate > m ? a.data.updatedDate : m), new Date(0)))
    : SERVICES_UPDATED;

  const entries: Entry[] = [
    { loc: `${SITE}/`, lastmod: newest, en: `${SITE}/`, zh: `${SITE}/zh` },
    { loc: `${SITE}/zh`, lastmod: newest, en: `${SITE}/`, zh: `${SITE}/zh` },
    { loc: `${SITE}/insights`, lastmod: newest, en: `${SITE}/insights`, zh: `${SITE}/zh/insights` },
    { loc: `${SITE}/zh/insights`, lastmod: newest, en: `${SITE}/insights`, zh: `${SITE}/zh/insights` },
    { loc: `${SITE}/privacy`, lastmod: LEGAL_UPDATED, en: `${SITE}/privacy`, zh: `${SITE}/zh/privacy` },
    { loc: `${SITE}/zh/privacy`, lastmod: LEGAL_UPDATED, en: `${SITE}/privacy`, zh: `${SITE}/zh/privacy` },
    { loc: `${SITE}/terms`, lastmod: LEGAL_UPDATED, en: `${SITE}/terms`, zh: `${SITE}/zh/terms` },
    { loc: `${SITE}/zh/terms`, lastmod: LEGAL_UPDATED, en: `${SITE}/terms`, zh: `${SITE}/zh/terms` },
  ];

  // Service landing pages (EN + ZH).
  for (const p of SERVICE_PATHS) {
    const lastmod = COURSE_UPDATED_PATHS.has(p)
      ? COURSE_UPDATED
      : NEW_LANDING_PATHS.has(p)
        ? NEW_LANDING_UPDATED
        : SERVICES_UPDATED;
    entries.push({ loc: `${SITE}${p}`, lastmod, en: `${SITE}${p}`, zh: `${SITE}/zh${p}` });
    entries.push({ loc: `${SITE}/zh${p}`, lastmod, en: `${SITE}${p}`, zh: `${SITE}/zh${p}` });
  }

  for (const a of en) {
    const s = articleSlug(a.id);
    entries.push({
      loc: `${SITE}/insights/${s}`,
      lastmod: day(a.data.updatedDate),
      en: `${SITE}/insights/${s}`,
      zh: zhSlugs.has(s) ? `${SITE}/zh/insights/${s}` : undefined,
    });
  }
  for (const a of zh) {
    const s = articleSlug(a.id);
    entries.push({
      loc: `${SITE}/zh/insights/${s}`,
      lastmod: day(a.data.updatedDate),
      en: enSlugs.has(s) ? `${SITE}/insights/${s}` : undefined,
      zh: `${SITE}/zh/insights/${s}`,
    });
  }

  const urls = entries
    .map((e) => {
      const alts =
        e.en && e.zh
          ? `\n    <xhtml:link rel="alternate" hreflang="en" href="${e.en}"/>` +
            `\n    <xhtml:link rel="alternate" hreflang="zh-Hans" href="${e.zh}"/>`
          : '';
      return `  <url>\n    <loc>${e.loc}</loc>\n    <lastmod>${e.lastmod}</lastmod>${alts}\n  </url>`;
    })
    .join('\n');

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    `${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': INSIGHTS_CACHE_CONTROL,
    },
  });
};
