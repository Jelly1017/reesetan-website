// src/pages/sitemap.xml.ts
// Sitemap built from the article collections at build time, so every new
// article (EN and ZH) is listed automatically. Replaces the old hand-written
// public/sitemap.xml, which only listed the two home pages.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SERVICE_PATHS } from '../lib/services';

export const prerender = true;

const SITE = 'https://www.reesetan.com';
const SERVICES_UPDATED = '2026-11-29';
const LEGAL_UPDATED = '2026-12-01';

const slugOf = (id: string) => id.replace(/\.md$/, '');
const day = (d: Date) => d.toISOString().slice(0, 10);

type Entry = { loc: string; lastmod: string; en?: string; zh?: string };

export const GET: APIRoute = async () => {
  const en = await getCollection('articles-en');
  const zh = await getCollection('articles-zh');
  const enSlugs = new Set(en.map((a) => slugOf(a.id)));
  const zhSlugs = new Set(zh.map((a) => slugOf(a.id)));
  const newest = day(
    [...en, ...zh].reduce((m, a) => (a.data.date > m ? a.data.date : m), new Date(0)),
  );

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
    entries.push({ loc: `${SITE}${p}`, lastmod: SERVICES_UPDATED, en: `${SITE}${p}`, zh: `${SITE}/zh${p}` });
    entries.push({ loc: `${SITE}/zh${p}`, lastmod: SERVICES_UPDATED, en: `${SITE}${p}`, zh: `${SITE}/zh${p}` });
  }

  for (const a of en) {
    const s = slugOf(a.id);
    entries.push({
      loc: `${SITE}/insights/${s}`,
      lastmod: day(a.data.date),
      en: `${SITE}/insights/${s}`,
      zh: zhSlugs.has(s) ? `${SITE}/zh/insights/${s}` : undefined,
    });
  }
  for (const a of zh) {
    const s = slugOf(a.id);
    entries.push({
      loc: `${SITE}/zh/insights/${s}`,
      lastmod: day(a.data.date),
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
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
