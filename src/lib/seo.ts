// src/lib/seo.ts
// SEO helpers — JSON-LD builders + page meta.
// All schema.org structured data lives here.

import type { Locale } from './i18n';
import { toKlIso } from './publish';
import { PUBLIC_COURSE } from './public-course';

const SITE_URL = import.meta.env.PUBLIC_SITE_URL || 'https://www.reesetan.com';
const SITE_NAME = 'Reese Tan';
const SITE_DESCRIPTION_EN = 'Reese Tan is a HRDC-accredited AI Trainer and full-time Digital Marketing Strategist. Helping SME owners and corporate teams replace manual tasks with AI — so they can do more in less time. HRD Corp Claimable. LPPEH 5 CPD Hours. Based in Malaysia.';
const SITE_DESCRIPTION_ZH = 'Reese Tan 是获得 HRDC 认证的 AI 培训师,也是全职数字营销策略顾问。帮助中小企业主和企业团队用 AI 替代重复工作——花更少时间,做更多事。马来西亚 HRD Corp 可报销,LPPEH 5 CPD 学时。';

export function getSiteUrl(): string {
  return SITE_URL;
}

export function getOgImage(): string {
  return `${SITE_URL}/og-image.jpg`;
}

/** Build a full <head> meta block for a page. */
export function pageMeta(opts: {
  title: string;
  description: string;
  locale: Locale;
  path: string;
  ogImage?: string;
  type?: 'website' | 'article';
  /** When set, these replace the path-derived hreflang pair. Omit a language that is not public. */
  alternates?: Partial<Record<'en' | 'zh-Hans', string>>;
}) {
  const { title, description, locale, path, ogImage, type = 'website', alternates } = opts;
  const url = `${SITE_URL}${path}`;
  const image = ogImage || getOgImage();
  const ogLocale = locale === 'zh' ? 'zh_CN' : 'en_MY';

  // Use the full SEO title for <title>, og:title, and twitter:title so
  // link previews (WhatsApp / iMessage / LinkedIn / Slack) show the
  // same full title that the browser tab shows — not the bare brand name.
  const fullTitle = title === SITE_NAME
    ? `${SITE_NAME} | AI Trainer for SMEs & Corporate Teams | Malaysia`
    : title.includes(SITE_NAME)
      ? title // already branded — don't add "· Reese Tan" twice
      : `${title} · ${SITE_NAME}`;

  return {
    title: fullTitle,
    description,
    canonical: url,
    openGraph: {
      type,
      url,
      title: fullTitle,
      description,
      image,
      siteName: SITE_NAME,
      locale: ogLocale,
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      image,
    },
    alternates: {
      languages: alternates
        ? Object.fromEntries(
            Object.entries(alternates).filter((entry): entry is ['en' | 'zh-Hans', string] => Boolean(entry[1])),
          )
        : {
            // Home is "/" (en) and "/zh" (zh, no trailing slash) to match the sitemap.
            en: `${SITE_URL}${path.replace(/^\/zh/, '') || '/'}`,
            'zh-Hans': `${SITE_URL}/zh${path.replace(/^\/zh/, '').replace(/^\/$/, '')}`,
          },
    },
  };
}

// ===========================================================================
// JSON-LD BUILDERS
// ===========================================================================

/** Person + Organization + WebSite + LocalBusiness — site-wide. */
export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}#reesetan`,
        name: 'Reese Tan',
        jobTitle: 'AI Trainer & Digital Marketing Strategist',
        description: SITE_DESCRIPTION_EN,
        url: SITE_URL,
        image: getOgImage(),
        sameAs: [
          'https://www.linkedin.com/in/reesetan/',
          'https://www.facebook.com/HartamasAcademy',
        ],
        telephone: '+60163356790',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Petaling Jaya',
          addressRegion: 'Selangor',
          addressCountry: 'MY',
        },
        knowsAbout: [
          'AI Tools Training',
          'Digital Marketing',
          'SME Training Malaysia',
          'Corporate AI Workshop',
          'Content Strategy',
          'Gemini AI',
          'Canva AI',
          'NotebookLM',
        ],
        hasCredential: [
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'HRDC Accredited Trainer',
            credentialCategory: 'Professional Certification',
            recognizedBy: { '@type': 'Organization', name: 'HRD Corp Malaysia' },
          },
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'LPPEH Approved Trainer — 5 CPD Hours',
            credentialCategory: 'Professional Certification',
            recognizedBy: { '@type': 'Organization', name: 'LPPEH Malaysia' },
          },
        ],
      },
      {
        '@type': ['EducationalOrganization', 'LocalBusiness'],
        '@id': `${SITE_URL}#training-business`,
        name: 'Reese Tan AI Training',
        description: SITE_DESCRIPTION_EN,
        url: SITE_URL,
        telephone: '+60163356790',
        image: getOgImage(),
        priceRange: 'From RM399', // RM399 standard public seat; HRD Corp claimable fee RM559; in-house quoted per group
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Level 13, Block A, Menara Prima, Jalan PJU 1/37, Dataran Prima',
          addressLocality: 'Petaling Jaya',
          addressRegion: 'Selangor',
          postalCode: '47301',
          addressCountry: 'MY',
        },
        geo: { '@type': 'GeoCoordinates', latitude: 3.1074, longitude: 101.6065 },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '09:00',
          closes: '18:00',
        },
        founder: { '@id': `${SITE_URL}#reesetan` },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}#website`,
        url: SITE_URL,
        name: 'Reese Tan — AI Trainer & Digital Marketing Strategist Malaysia',
        description: SITE_DESCRIPTION_EN,
        inLanguage: ['en-MY', 'zh-Hans'],
        publisher: { '@id': `${SITE_URL}#reesetan` },
      },
    ],
  };
}

/** Course schema — for the Mastering AI flagship. */
export function courseSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    '@id': `${SITE_URL}/training#course`,
    name: 'Mastering AI: Smart Prompts, Sharp Writing, Solid Research',
    alternateName: 'Mastering AI Smart Prompts — For Property Practitioners',
    description: 'A 5-hour hands-on AI tools training programme for SME owners, corporate teams, and property professionals. Covers Gemini, NotebookLM, Canva AI, and AI Agents. LPPEH approved for 5 CPD Hours. HRD Corp Claimable. No IT background required.',
    url: `${SITE_URL}/training`,
    image: getOgImage(),
    provider: { '@id': `${SITE_URL}#reesetan` },
    educationalCredentialAwarded: 'LPPEH 5 CPD Hours Certificate',
    timeRequired: 'PT5H',
    inLanguage: ['en', 'zh'],
    coursePrerequisites: 'No technical background required. Bring a laptop or smartphone.',
    teaches: [
      'AI Prompting using the RTOF formula',
      'Writing with AI tools',
      'Market research with Gemini and NotebookLM',
      'Creating visuals with Canva AI',
      'Building AI assistants with AI Agents',
    ],
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'onsite',
      location: {
        '@type': 'Place',
        name: 'Hartamas Training Centre, Petaling Jaya',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Level 13, Block A, Menara Prima',
          addressLocality: 'Petaling Jaya',
          addressRegion: 'Selangor',
          addressCountry: 'MY',
        },
      },
      offers: {
        '@type': 'Offer',
        price: '399',
        priceCurrency: 'MYR',
        availability: 'https://schema.org/InStock',
      },
    },
  };
}

/** Event + Course JSON-LD for the 12 January 2027 Hartamas public session. */
export function publicCourseEventSchema(opts: { url: string; inLanguage?: string[] }) {
  const venue = {
    '@type': 'Place',
    name: 'Hartamas Training Centre',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Level 13, Block A, Menara Prima, Jalan PJU 1/37, Dataran Prima',
      addressLocality: 'Petaling Jaya',
      addressRegion: 'Selangor',
      postalCode: '47301',
      addressCountry: 'MY',
    },
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Event',
        '@id': `${opts.url}#event`,
        name: PUBLIC_COURSE.title,
        description:
          'Public real estate AI marketing course. 5 CPD Hours approved by LPPEH. HRD Corp claimable. Target audience: EA / PEA / PM / V / REN / Public.',
        url: PUBLIC_COURSE.registerUrl,
        image: `${getSiteUrl()}${PUBLIC_COURSE.posterSrc}`,
        startDate: PUBLIC_COURSE.startDate,
        endDate: PUBLIC_COURSE.endDate,
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        eventStatus: 'https://schema.org/EventScheduled',
        location: venue,
        organizer: {
          '@type': 'Organization',
          name: PUBLIC_COURSE.organiser,
          url: 'https://hartamasacademy.com/',
        },
        performer: {
          '@type': 'Person',
          name: 'Reese Tan',
          jobTitle: 'Digital Marketing Strategist',
        },
        offers: [
          {
            '@type': 'Offer',
            name: 'Standard',
            price: '399',
            priceCurrency: 'MYR',
            availability: 'https://schema.org/InStock',
            url: PUBLIC_COURSE.registerUrl,
          },
          {
            '@type': 'Offer',
            name: 'HRD Corp Claimable Course Fee',
            price: '559',
            priceCurrency: 'MYR',
            availability: 'https://schema.org/InStock',
            url: PUBLIC_COURSE.registerUrl,
          },
        ],
      },
      {
        '@type': 'Course',
        '@id': `${opts.url}#public-course`,
        name: PUBLIC_COURSE.title,
        description:
          'AI-powered real estate marketing course for EA, PEA, PM, V, REN and the public. 5 CPD Hours approved by LPPEH. HRD Corp claimable.',
        url: opts.url,
        image: `${getSiteUrl()}${PUBLIC_COURSE.posterSrc}`,
        provider: {
          '@type': 'Organization',
          name: PUBLIC_COURSE.organiser,
        },
        educationalCredentialAwarded: 'LPPEH 5 CPD Hours',
        inLanguage: opts.inLanguage ?? ['en', 'zh'],
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: 'onsite',
          startDate: PUBLIC_COURSE.startDate,
          endDate: PUBLIC_COURSE.endDate,
          location: venue,
          instructor: { '@type': 'Person', name: 'Reese Tan' },
          offers: [
            {
              '@type': 'Offer',
              name: 'Standard',
              price: '399',
              priceCurrency: 'MYR',
              url: PUBLIC_COURSE.registerUrl,
            },
            {
              '@type': 'Offer',
              name: 'HRD Corp Claimable Course Fee',
              price: '559',
              priceCurrency: 'MYR',
              url: PUBLIC_COURSE.registerUrl,
            },
          ],
        },
      },
    ],
  };
}

/** FAQPage schema — for the 10 questions. */
export function faqSchema(faqs: Array<{ q: string; a: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['#faq-section', '#about-section', '#training-section'],
    },
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

/** VideoObject schema — for the AI chatbot demo. */
export function videoSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: 'AI Tools for Property Professionals — Live Demo',
    description: 'A live demonstration of AI tools in action — exactly what you\'ll learn to build in the training.',
    thumbnailUrl: `${SITE_URL}/images/aichatbot-demo-poster.jpg`,
    contentUrl: `${SITE_URL}/videos/aichatbot-demo.mp4`,
    embedUrl: 'https://www.youtube.com/shorts/F_xJ25AFyCM',
    uploadDate: '2026-01-15',
    duration: 'PT1M30S',
    inLanguage: 'en',
  };
}

/** Article schema for an Insights post, including an optional YouTube video. */
export function articleJsonLd(opts: {
  title: string;
  description: string;
  url: string;
  datePublished: Date;
  dateModified: Date;
  authorName: string;
  authorRole: string;
  authorUrl: string;
  inLanguage: 'en' | 'zh-Hans';
  keywords: string[];
  youtubeId?: string;
}) {
  const portrait = `${SITE_URL}/images/reese-real-portrait.jpg`;
  const image = opts.youtubeId ? `https://i.ytimg.com/vi/${opts.youtubeId}/hqdefault.jpg` : portrait;
  const video = opts.youtubeId
    ? {
        '@type': 'VideoObject',
        name: opts.title,
        description: opts.description,
        thumbnailUrl: image,
        embedUrl: `https://www.youtube-nocookie.com/embed/${opts.youtubeId}`,
        contentUrl: `https://www.youtube.com/watch?v=${opts.youtubeId}`,
        uploadDate: toKlIso(opts.datePublished),
      }
    : undefined;

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.title,
    description: opts.description,
    datePublished: toKlIso(opts.datePublished),
    dateModified: toKlIso(opts.dateModified),
    author: {
      '@type': 'Person',
      name: opts.authorName,
      jobTitle: opts.authorRole,
      url: opts.authorUrl,
    },
    publisher: {
      '@type': 'Person',
      name: 'Reese Tan',
      logo: { '@type': 'ImageObject', url: portrait },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': opts.url },
    image,
    keywords: opts.keywords.join(', '),
    inLanguage: opts.inLanguage,
    ...(video ? { video } : {}),
  };
}

/** BreadcrumbList schema. */
export function breadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
/** VideoObject schema for the Codex × ChatCut content-workflow video (YouTube Short). */
export function contentWorkflowVideoSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: 'One Recording, a Month of Content — Codex × ChatCut AI Editing for Property Agents',
    description: 'Reese Tan edits a talking-head video with Codex × ChatCut in 15 minutes: false starts cut, Chinese subtitles added, background blurred, key lines highlighted.',
    thumbnailUrl: 'https://i.ytimg.com/vi/Ppf8KtVjnjg/hqdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/Ppf8KtVjnjg',
    uploadDate: '2026-11-27',
    duration: 'PT1M45S',
    inLanguage: 'zh',
  };
}

/** Course schema for a landing page. No price, rating or review markup. */
export function landingCourseSchema(opts: {
  name: string;
  description: string;
  url: string;
  inLanguage?: string[];
  timeRequired?: string;
  teaches?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    '@id': `${opts.url}#course`,
    name: opts.name,
    description: opts.description,
    url: opts.url,
    image: getOgImage(),
    provider: { '@id': `${SITE_URL}#reesetan` },
    inLanguage: opts.inLanguage ?? ['en', 'zh'],
    ...(opts.timeRequired ? { timeRequired: opts.timeRequired } : {}),
    ...(opts.teaches ? { teaches: opts.teaches } : {}),
  };
}

/** Service schema for a landing page. No price, rating or review markup. */
export function landingServiceSchema(opts: {
  name: string;
  description: string;
  url: string;
  audience: string;
  serviceType?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${opts.url}#service`,
    name: opts.name,
    description: opts.description,
    url: opts.url,
    serviceType: opts.serviceType ?? 'AI service',
    audience: { '@type': 'Audience', audienceType: opts.audience },
    areaServed: { '@type': 'Country', name: 'Malaysia' },
    provider: { '@id': `${SITE_URL}#training-business` },
  };
}

/** Service schema — for the corporate and property training landing pages. */
export function serviceSchema(opts: { name: string; description: string; url: string; audience: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${opts.url}#service`,
    name: opts.name,
    description: opts.description,
    url: opts.url,
    serviceType: 'AI training',
    audience: { '@type': 'Audience', audienceType: opts.audience },
    areaServed: { '@type': 'Country', name: 'Malaysia' },
    provider: { '@id': `${SITE_URL}#training-business` },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'AI training',
      itemListElement: [{ '@type': 'Offer', itemOffered: { '@id': `${SITE_URL}/training#course` } }],
    },
  };
}
