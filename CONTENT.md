# Adding a weekly article

Write the English and Chinese versions ahead of time. Both files can sit in the repo before they go live. The site publishes them on the `pubDate` at **00:00 Asia/Kuala_Lumpur**. No extra deploy is required on that day.

Insight pages, the Insights lists, and `/sitemap.xml` are rendered on each request and only include an article once that moment has passed. A direct link before then returns 404. There is no RSS feed.

## Files

Use the **same file name** in both languages. That name is the URL slug.

| Language | File | URL |
|---|---|---|
| English | `src/content/en/your-slug.md` | `/insights/your-slug` |
| 中文 | `src/content/zh/your-slug.md` | `/zh/insights/your-slug` |

`your-slug` is lowercase, with hyphens, and no spaces. The two files are one pair: the language switch and the `hreflang` links connect them. If one language is not public yet, that link is left off.

Commit and push to `main` whenever the drafts are ready. They stay hidden until `pubDate`.

## Frontmatter

```yaml
---
title: "Article title"
description: "One or two sentences for Google and the Insights card."
pubDate: 2027-02-02
updatedDate: 2027-02-02
tags:
  - AI training
  - HRD Corp
youtubeId: Ppf8KtVjnjg
author: Reese Tan
authorRole: HRDC-Accredited AI Trainer & Digital Marketing Strategist
---
```

| Field | Required | Notes |
|---|---|---|
| `title` | yes | Page `<h1>` and the Article schema headline. |
| `description` | yes | Meta description and the card excerpt. |
| `pubDate` | yes | `YYYY-MM-DD`. Goes live at 00:00 that day in Kuala Lumpur. A time is allowed (`2027-02-02T09:30:00+08:00`) if it should not be midnight. Older posts may still use `date`; new posts should use `pubDate`. |
| `updatedDate` | no | Same format. Defaults to `pubDate`. Shown on the page, and used as `dateModified`, only when it falls on a later day. |
| `tags` | no | Topic labels on the page, and `keywords` in the Article schema when you set them. |
| `youtubeId` | no | The 11-character id only, not a full YouTube URL. Renders a 16:9 embed at the top of the article and adds a VideoObject to the Article schema. |
| `author` | yes | Byline. |
| `authorRole` | yes | Line under the author name. Write this in the language of the file. |

Then write the article in Markdown under the frontmatter.

## Images

Put image files in `public/images/insights/your-slug/`.

Reference them from Markdown with a root path and a real alt text:

```markdown
![Reese teaching a small team in Petaling Jaya](/images/insights/your-slug/workshop.jpg)
```

Do not put article images inside `src/content/`. Only files in `public/` are served as-is.

## Sample pair

`src/content/en/sample-scheduled-post.md` and `src/content/zh/sample-scheduled-post.md` are dated **18 January 2027**. They exist so the schedule can be checked. Delete both files before that date, or replace the body and the date when you want a real post at that slug.

To preview a draft locally before its date, run `npm run dev` and temporarily set `pubDate` to yesterday. Put the real date back before you commit.
