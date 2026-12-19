// src/lib/services.ts
// Copy for the service landing pages, in English and Chinese.
// Every fact here is already stated elsewhere on the site (homepage, FAQ,
// Course schema or the HRDCorp / real-estate articles). Anything we could not
// confirm is left out of the page and marked [CHECK] in a comment instead.
// The consultation entries are the approved page copy. Do not reword them.

import type { Locale } from './i18n';
import { extraEn, extraZh, type ExtraServiceKey } from './landing-copy';
import { PUBLIC_COURSE } from './public-course';

export type ServiceKey = 'corporate' | 'property' | 'course' | 'consultation' | 'video' | 'hrdc';

/** A run of visible text: plain, bold, or a link. Concatenated runs are the sentence. */
export type InlinePart =
  | string
  | { strong: string }
  | { href: string; label: string };

export type ServiceItem = string | InlinePart[];

export interface ServiceTailParagraph { kind: 'p'; parts: InlinePart[] }
export interface ServiceTailList { kind: 'list'; items: ServiceItem[]; ordered?: boolean }
export interface ServiceTailHeading { kind: 'h3'; text: string }
export interface ServiceTailTable { kind: 'table'; headers: string[]; rows: ServiceItem[][] }
export interface ServiceTailNote { kind: 'note'; parts: InlinePart[] }
export type ServiceTail =
  | ServiceTailParagraph
  | ServiceTailList
  | ServiceTailHeading
  | ServiceTailTable
  | ServiceTailNote;

export interface ServiceFaq {
  q: string;
  a: string;
  /** Renders `label` inside `a` as a link. `a` stays the plain text used in FAQPage JSON-LD. */
  link?: { label: string; href: string };
  /** Rich answer with bold/links. When set, this is rendered instead of `a` / `link`. */
  parts?: InlinePart[];
}
export interface ServiceBlock {
  heading: string;
  intro?: string | InlinePart[];
  items?: ServiceItem[];
  ordered?: boolean;
  tail?: ServiceTail[];
}
export interface ServiceLink { label: string; href: string }

export interface ServiceCta {
  primary: string;
  secondary: string;
}

export interface ServiceClosing extends ServiceCta {
  heading: string;
  text: string;
}

export interface ServiceCopy {
  path: string;              // locale-less path, e.g. "/training"
  title: string;             // <title> (" · Reese Tan" is added by pageMeta)
  description: string;       // meta description, ~150 chars
  eyebrow: string;
  h1: string;
  lead: string | InlinePart[]; // 2–3 sentences: the quotable direct answer
  badges: string[];
  facts: Array<{ label: string; value: string | InlinePart[] }>;
  blocks: ServiceBlock[];
  faqs: ServiceFaq[];
  related: ServiceLink[];    // internal links to articles and sister pages
  breadcrumb: string;
  /** Hero button labels. Falls back to the shared labels when omitted. */
  heroCta?: ServiceCta;
  /** Closing band. Falls back to the shared band when omitted. */
  closing?: ServiceClosing;
  /** Heading above the related links. Falls back to "Related guides" / "相关阅读". */
  relatedHeading?: string;
  /** Bare wa.me link, with no prefilled message. */
  plainWhatsApp?: boolean;
  /**
   * Custom JSON-LD for this landing page. When set, replaces the default
   * Service / Mastering AI Course schema. Never include price, rating or review.
   */
  structuredData?: {
    course?: {
      name: string;
      description: string;
      timeRequired?: string;
      teaches?: string[];
    };
    service?: {
      name: string;
      description: string;
      serviceType?: string;
    };
    /** Emit Event + Course JSON-LD for the 12 January 2027 public session. */
    publicEvent?: boolean;
  };
  /** Official flyer shown on the landing page. */
  poster?: { src: string; alt: string; caption: string };
  /** External registration URL. When set, the hero primary button uses this link. */
  registerHref?: string;
}

const WA = 'https://wa.me/60163356790';

const en: Record<ServiceKey, ServiceCopy> = {
  corporate: {
    path: '/corporate-ai-training',
    title: 'Corporate AI Training Malaysia, HRDC Claimable | Reese Tan',
    description: 'Hands-on, in-house AI training for Malaysian SME and corporate teams. HRDC accredited trainer, HRD Corp claimable, in English or Chinese. Min 10 pax.',
    eyebrow: 'SME & Corporate Training',
    h1: 'Corporate AI Training in Malaysia, HRDC Claimable',
    lead: 'A hands-on AI workshop run at your office, for your team, on your real work. Reese Tan is an HRDC Accredited Trainer, so HRD Corp registered companies can claim the fee. Teams leave with prompts, an AI assistant and a 5-task action plan they use the next day.',
    badges: ['HRD Corp Claimable', 'HRDC Accredited', 'Min 10 pax', 'Half / Full day', 'EN / 中文'],
    facts: [
      { label: 'Format', value: 'In-house, half day or full day' },
      { label: 'Group size', value: 'Minimum 10 participants' },
      { label: 'Language', value: 'English or Mandarin' },
      { label: 'Fee', value: 'Quoted per group: contact us for a quote' },
      { label: 'Funding', value: 'HRD Corp claimable' },
      { label: 'Tools', value: 'Free tools only: Gemini, NotebookLM, Canva AI, Gamma' },
    ],
    blocks: [
      {
        heading: 'Who is this training for?',
        items: [
          'SME owners who want their team to do more with the same headcount.',
          'HR and L&D managers looking for an HRD Corp claimable AI course.',
          'Marketing, sales and admin teams who spend hours on writing, research and reports.',
          'Teams with no tech background. If you can use WhatsApp, you can do this.',
        ],
      },
      {
        heading: 'What will your team learn?',
        intro: 'The workshop follows the Mastering AI programme, adapted to your industry and daily tasks.',
        ordered: true,
        items: [
          'AI foundations and mindset: how AI tools actually work.',
          'AI prompting basics: the RTOF formula, plus 10 ready-made prompts for your work.',
          'Smart prompting: research competitors, trends and customers in minutes.',
          'AI workflow set-up: pick 5 daily tasks you will never do by hand again.',
          'Canva + AI design: graphics, social posts and ad visuals without a designer.',
          'AI agents and skills: build an assistant that knows your work and brand voice.',
        ],
      },
      {
        heading: 'What does your team walk out with?',
        items: [
          '10 copy-paste AI prompt templates for daily work tasks.',
          'A personal AI assistant (Gemini Gem), set up and tested.',
          'A Canva visual template ready to reuse.',
          'A Gamma presentation built from your own content.',
          'A written 5-task AI action plan for the week ahead.',
          'A certificate of completion for every participant.',
        ],
      },
      {
        heading: 'How does the HRD Corp claim work?',
        intro: 'If your company pays the HRD Corp levy, you can usually claim back most or all of the fee. Reese handles the e-TRiS paperwork; your HR team signs off.',
        ordered: true,
        items: [
          'Check your HRD Corp balance in e-TRiS.',
          'Agree the date, group size and outline with Reese.',
          'Your HR team submits the grant application before the training date.',
          'Run the training, with attendance records for every participant.',
          'File the claim with the invoice and attendance documents.',
        ],
      },
      {
        heading: 'Does it work?',
        items: [
          '500+ professionals trained across SMEs, corporate teams, real estate agencies and marketing departments.',
          'One SME marketing team cut content creation time by 70% within 30 days of training, with the same output quality.',
          'Rated 4.8/5 on Google Reviews.',
        ],
      },
    ],
    faqs: [
      { q: 'Is this corporate AI training HRD Corp claimable?', a: 'Yes. Reese Tan is an HRDC Accredited Trainer and the workshop is HRD Corp claimable. HRD Corp registered companies can typically claim back 80–100% of the fee after filing a clean claim.' },
      { q: 'How much does in-house AI training cost?', a: 'In-house workshops are quoted per group. The fee depends on group size, length and how much the content is tailored to your team, so contact us for a quote.' },
      { q: 'What is the minimum group size?', a: 'The minimum is 10 participants. Sessions run as a half day or a full day, at your office.' },
      { q: 'Can the training be in Chinese?', a: 'Yes. Reese teaches in English or Mandarin, so you can pick the language that suits your team.' },
      { q: 'Does my team need paid AI tools?', a: 'No. The training uses free tools only, such as Gemini, NotebookLM, Canva AI and Gamma. Participants just bring a laptop or phone.' },
    ],
    related: [
      { label: 'HRD Corp Claimable AI Training Malaysia', href: '/hrdc-claimable-ai-training-malaysia' },
      { label: 'AI Video Editing Workshop Malaysia', href: '/ai-video-editing-workshop-malaysia' },
      { label: 'How to claim HRDCorp for AI training', href: '/insights/how-to-claim-hrdcorp-ai-training-malaysia-2026' },
      { label: 'AI training for SMEs in Malaysia: the practical guide', href: '/insights/ai-training-malaysia-smes-guide' },
      { label: 'Why teams stop using AI, and how to stop it', href: '/insights/why-teams-stop-using-ai-malaysia' },
      { label: '10 AI use cases for Malaysian office workers', href: '/insights/10-ai-use-cases-malaysian-office-workers' },
      { label: 'The Mastering AI course outline', href: '/training' },
    ],
    breadcrumb: 'Corporate AI Training',
  },

  property: {
    path: '/ai-training-real-estate-agents',
    title: 'Content to Closing: AI-Powered Real Estate Marketing | Reese Tan',
    description: 'Public Hartamas Academy course on 12 January 2027. 5 CPD Hours approved by LPPEH, HRD Corp claimable. RM399 / RM559 per pax.',
    eyebrow: 'For Property Professionals',
    h1: 'Content to Closing: AI-Powered Real Estate Marketing',
    lead: 'The next public session is Tuesday, 12 January 2027, 10:00am – 4:30pm, at Hartamas Training Centre, Petaling Jaya. Organised by Hartamas Academy and taught by Ms. Reese Tan, Digital Marketing Strategist. It is approved for 5 CPD Hours by LPPEH and is HRD Corp claimable. Standard fee RM399 per pax; HRD Corp Claimable Course Fee RM559 per pax.',
    badges: ['5 CPD Hours', 'Approved by LPPEH', 'HRD Corp Claimable', '12 January 2027', 'Hartamas Academy'],
    facts: [
      { label: 'Course', value: PUBLIC_COURSE.title },
      { label: 'Date', value: PUBLIC_COURSE.dateEn },
      { label: 'Time', value: PUBLIC_COURSE.timeEn },
      { label: 'Venue', value: PUBLIC_COURSE.venue },
      { label: 'CPD', value: PUBLIC_COURSE.cpdEn },
      { label: 'Funding', value: 'HRD Corp Claimable' },
      { label: 'Organiser', value: PUBLIC_COURSE.organiser },
      { label: 'Trainer', value: PUBLIC_COURSE.trainerEn },
      { label: 'Audience', value: PUBLIC_COURSE.audience },
      { label: 'Price', value: PUBLIC_COURSE.priceEn },
      { label: 'Language', value: 'English or Mandarin' },
      {
        label: 'Register',
        value: [{ href: PUBLIC_COURSE.registerUrl, label: 'Hartamas Academy registration' }],
      },
    ],
    poster: {
      src: PUBLIC_COURSE.posterSrc,
      alt: 'Official Hartamas Academy poster for Content to Closing: AI-Powered Real Estate Marketing on 12 January 2027',
      caption: 'Official flyer: Content to Closing, 12 January 2027, Hartamas Academy.',
    },
    registerHref: PUBLIC_COURSE.registerUrl,
    heroCta: { primary: 'Register for 12 January 2027', secondary: 'WhatsApp me' },
    closing: {
      heading: 'Ready to join the 12 January 2027 session?',
      text: 'Register with Hartamas Academy for Content to Closing: AI-Powered Real Estate Marketing. Tuesday, 12 January 2027, 10:00am – 4:30pm.',
      primary: 'Register on Hartamas Academy',
      secondary: 'WhatsApp',
    },
    structuredData: { publicEvent: true },
    blocks: [
      {
        heading: 'Next public session',
        intro: 'Hartamas Academy public course. Register on the Hartamas Academy page.',
        items: [
          `Title: ${PUBLIC_COURSE.title}`,
          `Date: ${PUBLIC_COURSE.dateEn}`,
          `Time: ${PUBLIC_COURSE.timeEn}`,
          `Venue: ${PUBLIC_COURSE.venue}`,
          `Accreditation: ${PUBLIC_COURSE.cpdEn}. HRD Corp Claimable.`,
          `Organiser: ${PUBLIC_COURSE.organiser}`,
          `Trainer: ${PUBLIC_COURSE.trainerEn}`,
          `Target audience: ${PUBLIC_COURSE.audience}`,
          `Price: ${PUBLIC_COURSE.priceEn}`,
        ],
        tail: [
          {
            kind: 'p',
            parts: [
              { href: PUBLIC_COURSE.registerUrl, label: 'Register for the 12 January 2027 session' },
              '.',
            ],
          },
        ],
      },
      {
        heading: 'Who is this course for?',
        items: [
          'Target audience: EA / PEA / PM / V / REN / Public.',
          'Real estate agents and negotiators who want more listings and faster replies.',
          'Agency principals who want their team on the same AI workflow.',
          'Property managers and valuers who spend hours on reports and emails.',
          'Agents who need CPD hours for their annual renewal.',
        ],
      },
      {
        heading: 'What will you be able to do?',
        items: [
          'Write property descriptions for PropertyGuru and iProperty in minutes.',
          'Qualify WhatsApp leads with AI, so you call the serious buyers first.',
          'Turn one recording session into a month of short videos.',
          'Create listing graphics and social posts with Canva AI, no designer needed.',
          'Research an area, a project or a market trend in seconds with Gemini and NotebookLM.',
          'Build a personal AI assistant that writes in your own voice.',
        ],
      },
      {
        heading: 'How do the CPD hours and HRD Corp claim work together?',
        intro: 'The course is both LPPEH approved and HRD Corp claimable. You record 5 CPD hours on your renewal, and your agency claims the fee from its HRD Corp levy. Past attendees used one day to tick their CPD box and get a tool they use every day.',
      },
      {
        heading: 'Which property workshops have run before?',
        items: [
          'AI for Real Estate, Hartamas, August 2025.',
          'Real Estate AI Tools, Hartamas, May 2025.',
          'Sales Funnel Workshop, Petaling Jaya, January 2025.',
        ],
      },
    ],
    faqs: [
      { q: 'Is this AI course approved for LPPEH CPD hours?', a: 'Yes. The 12 January 2027 session is approved for 5 CPD Hours by LPPEH.' },
      { q: 'When and where is the next public session?', a: 'Tuesday, 12 January 2027, 10:00am – 4:30pm, at Hartamas Training Centre, Level 13, Block A, Menara Prima, Jalan PJU 1/37, Dataran Prima, 47301 Petaling Jaya, Selangor D.E.' },
      { q: 'How much does the course cost?', a: 'RM399 per pax (Standard) / RM559 per pax (HRD Corp Claimable Course Fee). In-house sessions for your agency are quoted separately.' },
      { q: 'Who can attend?', a: 'Target audience: EA / PEA / PM / V / REN / Public.' },
      { q: 'How do I register?', a: 'Register on the Hartamas Academy page for Content to Closing: AI-Powered Real Estate Marketing.', link: { label: 'Hartamas Academy page', href: PUBLIC_COURSE.registerUrl } },
      { q: 'Can my agency claim the fee from HRD Corp?', a: 'Yes. The course is HRD Corp claimable, so an agency registered with HRD Corp can claim the fee while you earn your CPD hours.' },
      { q: 'Do I need to be good with technology?', a: 'No. The course is designed for people with no tech background. Bring a laptop or phone; every tool is free.' },
      { q: 'Can you run it in-house for my agency?', a: 'Yes. In-house sessions need a minimum of 10 participants and can run as a half day or full day, in English or Mandarin.' },
      { q: 'Which AI tools will I learn?', a: 'Free tools such as Gemini, NotebookLM, Canva AI, Gamma, CapCut and ChatGPT, applied to listings, leads and content.' },
    ],
    related: [
      { label: 'Register on Hartamas Academy', href: PUBLIC_COURSE.registerUrl },
      { label: 'AI for real estate professionals in Malaysia: 2026 guide', href: '/insights/ai-for-real-estate-professionals-malaysia-2026' },
      { label: '7 free AI tools every Malaysian real estate agent needs', href: '/insights/7-free-ai-tools-malaysian-real-estate-agents-2026' },
      { label: 'How to write AI property descriptions that rank on PropertyGuru and iProperty', href: '/insights/ai-property-descriptions-propertyguru-iproperty-2026' },
      { label: 'AI WhatsApp lead qualification for real estate agents', href: '/insights/ai-whatsapp-lead-qualification-malaysian-real-estate-2026' },
      { label: 'AI video editing for property agents with Codex and ChatCut', href: '/insights/ai-video-editing-property-agents-codex-chatcut' },
      { label: 'Codex vs ChatGPT vs Gemini for real estate agents', href: '/insights/codex-vs-chatgpt-vs-gemini-malaysian-real-estate-2026' },
    ],
    breadcrumb: 'AI Training for Real Estate Agents',
  },

  course: {
    path: '/training',
    title: 'Mastering AI Course, 5 Hours, HRDC Claimable | Reese Tan',
    structuredData: { publicEvent: true },
    description: 'Mastering AI: Smart Prompts, Sharp Writing, Solid Research. A 5-hour hands-on AI course with 6 modules and 5 deliverables. HRD Corp claimable, LPPEH 5 CPD hours.',
    eyebrow: 'Flagship Programme',
    h1: 'Mastering AI: Smart Prompts, Sharp Writing, Solid Research',
    lead: 'Mastering AI is a 5-hour, hands-on AI course for working professionals. In one session you build real AI workflows with free tools, and leave with 5 finished deliverables. It is HRD Corp claimable and LPPEH approved for 5 CPD hours.',
    badges: ['5 hours', 'HRD Corp Claimable', 'LPPEH 5 CPD Hours', 'EN / 中文', 'Laptop or phone'],
    poster: {
      src: PUBLIC_COURSE.posterSrc,
      alt: 'Official Hartamas Academy poster for Content to Closing: AI-Powered Real Estate Marketing on 12 January 2027',
      caption: 'Official flyer for the next public session: Content to Closing, 12 January 2027.',
    },
    registerHref: PUBLIC_COURSE.registerUrl,
    heroCta: { primary: 'Register for 12 January 2027', secondary: 'WhatsApp me' },
    closing: {
      heading: 'Join the next public session',
      text: 'Content to Closing: AI-Powered Real Estate Marketing. Tuesday, 12 January 2027, 10:00am – 4:30pm at Hartamas Training Centre, Petaling Jaya.',
      primary: 'Register on Hartamas Academy',
      secondary: 'WhatsApp',
    },
    facts: [
      { label: 'Length', value: '5 hours (half day), or a full day' },
      { label: 'Modules', value: '6 hands-on modules' },
      { label: 'Deliverables', value: '5, built in the room' },
      { label: 'Language', value: 'English or Mandarin' },
      { label: 'Venue', value: 'Hartamas Training Centre, Menara Prima, Petaling Jaya, or in-house' },
      { label: 'Public seat', value: PUBLIC_COURSE.priceEn },
      { label: 'Next public session', value: `${PUBLIC_COURSE.dateEn}, ${PUBLIC_COURSE.timeEn}` },
      { label: 'Certificate', value: 'Completion certificate for every participant' },
    ],
    blocks: [
      {
        heading: 'What are the 6 modules?',
        ordered: true,
        items: [
          'AI Foundations & Mindset: understand how AI tools actually work.',
          'AI Prompting Basics: learn the RTOF formula and leave with 10 ready-made prompts.',
          'Smart Prompting Techniques: research competitors, trends and customers faster.',
          'AI Workflow Setup: pick 5 daily tasks you will never do by hand again.',
          'Canva + AI Design: graphics, social posts and ad visuals without a designer.',
          'AI Agents & Skills: build an AI assistant that remembers how you work.',
        ],
      },
      {
        heading: 'What do you take home?',
        ordered: true,
        items: [
          '10 copy-paste AI prompt templates for daily work tasks.',
          'A personal AI assistant (Gemini Gem), set up and tested.',
          'A Canva visual template ready to reuse for your business.',
          'A Gamma presentation built from your own content.',
          'A written 5-task AI action plan for the week ahead.',
        ],
      },
      {
        heading: 'Who teaches it?',
        intro: 'Reese Tan, an HRDC Accredited Trainer with 15+ years in SME growth, corporate marketing, digital advertising and content strategy. Reese is a full-time marketer, not a tech consultant, and has trained 500+ professionals.',
      },
      {
        heading: 'How can you join?',
        items: [
          'In-house for your company: minimum 10 participants, HRD Corp claimable.',
          'For property agencies: the same course with 5 LPPEH CPD hours.',
          `Next public session: ${PUBLIC_COURSE.title}, ${PUBLIC_COURSE.dateEn}, ${PUBLIC_COURSE.timeEn}, Hartamas Training Centre, Petaling Jaya. ${PUBLIC_COURSE.priceEn}.`,
        ],
      },
    ],
    faqs: [
      { q: 'How long is the Mastering AI course?', a: 'The core course is 5 hours, run as a half day. It can also run as a full day for in-house groups.' },
      { q: 'Is the Mastering AI course HRD Corp claimable?', a: 'Yes. It is HRD Corp claimable, and it is LPPEH approved for 5 CPD hours for property professionals.' },
      { q: 'Do I need any paid AI subscriptions?', a: 'No. Every exercise uses free tools such as Gemini, NotebookLM, Canva AI and Gamma. Bring a laptop or phone.' },
      { q: 'Is the course taught in Chinese?', a: 'It is available in English or Mandarin.' },
      { q: 'How much is a public seat?', a: `The next public Hartamas Academy session is ${PUBLIC_COURSE.title} on ${PUBLIC_COURSE.dateEn}. ${PUBLIC_COURSE.priceEn}. In-house workshops for your team are quoted separately.` },
      { q: 'Will I get a certificate?', a: 'Yes. Every participant receives a certificate of completion and a personal AI action plan.' },
    ],
    related: [
      { label: 'Register: Content to Closing, 12 January 2027', href: PUBLIC_COURSE.registerUrl },
      { label: 'Corporate AI training for your team', href: '/corporate-ai-training' },
      { label: 'AI training for real estate agents (LPPEH CPD)', href: '/ai-training-real-estate-agents' },
      { label: 'How to claim HRDCorp for AI training', href: '/insights/how-to-claim-hrdcorp-ai-training-malaysia-2026' },
      { label: '10 AI use cases for Malaysian office workers', href: '/insights/10-ai-use-cases-malaysian-office-workers' },
      { label: 'I let AI plan my Penang trip', href: '/insights/i-let-ai-plan-my-penang-trip' },
    ],
    breadcrumb: 'Mastering AI Course',
  },

  consultation: {
    path: '/consultation',
    title: 'One-to-one AI Consultation for Your Workflow',
    description: 'Learning AI on your own? Start with a 1–2 hour diagnostic of your daily workflow and where your data lives, then agree a plan. In Chinese or English.',
    eyebrow: 'One-to-one AI Consultation',
    h1: 'One-to-one AI Consultation: Learn AI on Your Own Workflow',
    lead: 'Want AI to help with your daily work, but it\'s just you? I don\'t run a class for one person. If you\'re learning on your own, we work one-to-one: we start from the work you actually do every day, look at how you do it now, and then bring AI into your workflow step by step. Sessions are in Chinese or English, using free AI tools only.',
    badges: ['One-to-one', 'Online', 'Starts with a 1–2 hour diagnostic', 'Chinese / English', 'Free AI tools'],
    facts: [
      { label: 'Format', value: 'One-to-one consultation, online' },
      { label: 'First step', value: '1–2 hour diagnostic' },
      { label: 'After that', value: 'Follow the plan, with further sessions as needed' },
      { label: 'Payment', value: 'Paid before each session' },
      { label: 'Language', value: 'Chinese or English' },
      { label: 'Tools', value: 'Free AI tools, such as ChatGPT and Gemini' },
    ],
    blocks: [
      {
        heading: 'Who is one-to-one consultation for?',
        items: [
          [{ strong: 'Business owners:' }, ' you sort records, update prices and write reports every day, and want to do it faster and more neatly.'],
          [{ strong: 'Sole proprietors (one-person businesses, small shops):' }, ' you handle everything yourself and want someone to walk you through it, based on how you actually work.'],
          [{ strong: 'Staff who want to improve their own workflow:' }, ' you want AI to help with the sorting, recording and writing you repeat every day.'],
        ],
        tail: [
          { kind: 'p', parts: ['For example:'] },
          {
            kind: 'list',
            items: [
              'A hardware shop owner who wants to update price lists, organise stock records and write product features.',
              'A real estate agent who wants to write listings and organise client details.',
            ],
          },
          {
            kind: 'p',
            parts: [
              { strong: 'If you\'re a team:' },
              ' small classes start from 10 people. Corporate in-house training can be claimed from HRD Corp. See ',
              { href: '/corporate-ai-training', label: 'corporate AI training' },
              '.',
            ],
          },
        ],
      },
      {
        heading: 'How does one-to-one consultation work?',
        ordered: true,
        items: [
          [{ strong: 'A first chat (free, 30 minutes):' }, ' book a free 30-minute consultation or WhatsApp me, and tell me briefly about your work and what you\'d like help with.'],
          [{ strong: 'Diagnostic (1–2 hours):' }, ' we look at your real daily workflow, find out where your data lives (for example a notebook, Excel or Google Sheets), and find the step that takes the most time.'],
          [{ strong: 'Agree a plan:' }, ' based on the diagnostic, we decide which step to start with, how to do it, and how many more sessions you\'ll need.'],
          [{ strong: 'Carry on with the plan:' }, ' further sessions as needed, each one finishing one part. Payment is made before each session.'],
        ],
      },
      {
        heading: 'What can I help you with?',
        items: [
          [{ strong: 'Sorting records:' }, ' turn scattered stock, client or work records into a clear table.'],
          [{ strong: 'Comparing price lists:' }, ' compare price lists from different sources and spot the differences and what needs updating.'],
          [{ strong: 'Writing product descriptions or listings:' }, ' write a clear first draft from the details you provide.'],
          [{ strong: 'Writing reports and summaries:' }, ' turn data or long documents into a report or summary with clear key points.'],
          [{ strong: 'Sorting out your workflow:' }, ' see how each step is done and where the time goes, and decide which steps AI can help with.'],
        ],
      },
      {
        heading: 'What AI can\'t do',
        intro: 'To set honest expectations:',
        items: [
          [{ strong: 'AI is not a stock or inventory system.' }, ' It doesn\'t know how much stock is actually in your storeroom. It can help you sort records, compare price lists, and write descriptions and summaries, but your stock still depends on accurate records of what comes in and goes out.'],
          [{ strong: 'AI makes mistakes.' }, ' It can misread numbers or add details that aren\'t there, so you still need to check what AI produces.'],
          [{ strong: 'A tool doesn\'t replace a clear process.' }, ' If your records are messy, sort out the records and the steps first, and then AI can help. That\'s why we start with a diagnostic.'],
        ],
      },
    ],
    faqs: [
      { q: 'I\'m the only one. Can I join a class?', a: 'You can get help, but not as a class: it\'s a one-to-one consultation. I don\'t run a class for one person. If you\'re learning on your own, we work one-to-one, planned around your own workflow and data.' },
      { q: 'How does one-to-one consultation start?', a: 'It starts with a 1–2 hour diagnostic. We look at your daily workflow, find out where your data lives, and find the step that takes the most time. Then we agree a plan. After that, we book further sessions as needed.' },
      { q: 'Do I need paid AI tools?', a: 'No. The consultation uses free AI tools only, such as ChatGPT and Gemini. Sessions are online, so you just need a laptop or phone.' },
      { q: 'Can the sessions be in Chinese?', a: 'Yes. One-to-one consultation can be in Chinese or English.' },
      { q: 'A few of us want to learn together. What are the options?', a: 'Small classes start from 10 people. If your company is sending staff for in-house training, it can be claimed from HRD Corp. See corporate AI training.', link: { label: 'corporate AI training', href: '/corporate-ai-training' } },
    ],
    relatedHeading: 'Related reading',
    related: [
      { label: 'What Can AI Do for My Daily Work? 6 Malaysian Industry Examples', href: '/insights/ai-daily-workflows-malaysia-industries' },
      { label: 'Corporate AI training', href: '/corporate-ai-training' },
      { label: 'The Mastering AI course', href: '/training' },
    ],
    breadcrumb: 'One-to-one AI Consultation',
    heroCta: { primary: 'Book a free 30-minute consultation', secondary: 'WhatsApp me' },
    closing: {
      heading: 'Want to talk through your workflow first?',
      text: 'Book a free 30-minute consultation and tell me which step of your day takes the most time.',
      primary: 'Book a free 30-minute consultation',
      secondary: 'WhatsApp me: +60 16-335 6790',
    },
    plainWhatsApp: true,
  },
};

const zh: Record<ServiceKey, ServiceCopy> = {
  corporate: {
    path: '/corporate-ai-training',
    title: '马来西亚企业 AI 培训,HRDC 可报销 | Reese Tan',
    description: '为马来西亚中小企业和企业团队提供实操 AI 内训。HRDC 认证培训师,HRD Corp 可报销,中文或英文授课,10 人起。',
    eyebrow: '中小企业 & 企业培训',
    h1: '马来西亚企业 AI 培训(HRDC 可报销)',
    lead: '在您的公司、为您的团队、用您真实的工作内容进行的实操 AI 工作坊。Reese Tan 是 HRDC 认证培训师,已注册 HRD Corp 的公司可以报销费用。学员带走提示模板、AI 助手和 5 任务行动计划,第二天就能用。',
    badges: ['HRD Corp 可报销', 'HRDC 认证', '10 人起', '半天 / 全天', 'EN / 中文'],
    facts: [
      { label: '形式', value: '企业内训,半天或全天' },
      { label: '人数', value: '最少 10 人' },
      { label: '语言', value: '中文或英文' },
      { label: '费用', value: '按团队报价,欢迎联系索取' },
      { label: '资助', value: 'HRD Corp 可报销' },
      { label: '工具', value: '全部免费工具:Gemini、NotebookLM、Canva AI、Gamma' },
    ],
    blocks: [
      {
        heading: '这个培训适合谁?',
        items: [
          '想让团队用同样人手做更多事的中小企业老板。',
          '在找 HRD Corp 可报销 AI 课程的 HR 和培训经理。',
          '每天花大量时间写文案、做研究、写报告的营销、销售和行政团队。',
          '没有技术背景的团队。会用 WhatsApp,就学得会。',
        ],
      },
      {
        heading: '团队会学到什么?',
        intro: '工作坊以 Mastering AI 课程为基础,按您的行业和日常任务调整。',
        ordered: true,
        items: [
          'AI 基础与思维:理解 AI 工具真正的工作原理。',
          'AI 提示基础:RTOF 公式,加上 10 个现成提示词。',
          '智能提示技巧:几分钟内研究竞品、趋势和客户。',
          'AI 工作流搭建:挑出 5 个不再手动做的日常任务。',
          'Canva + AI 设计:无需设计师也能做图、社交帖和广告视觉。',
          'AI 智能体与技能:搭建懂您工作和品牌语气的 AI 助手。',
        ],
      },
      {
        heading: '团队会带走什么?',
        items: [
          '10 个日常任务的复制即用 AI 提示模板。',
          '一个搭建并测试好的个人 AI 助手(Gemini Gem)。',
          '一个可重复使用的 Canva 视觉模板。',
          '一份用自己内容搭建的 Gamma 演示。',
          '一份下周的 5 任务 AI 行动计划。',
          '每位学员一份完成证书。',
        ],
      },
      {
        heading: 'HRD Corp 报销怎么做?',
        intro: '如果公司有缴交 HRD Corp 税,通常可以拿回大部分甚至全部费用。e-TRiS 文件由 Reese 处理,HR 只需签批。',
        ordered: true,
        items: [
          '在 e-TRiS 查看公司的 HRD Corp 余额。',
          '和 Reese 确认日期、人数和课程大纲。',
          'HR 在培训日期前提交资助申请。',
          '进行培训,并保留每位学员的出席记录。',
          '提交发票和出席文件,申请报销。',
        ],
      },
      {
        heading: '效果如何?',
        items: [
          '已培训 500+ 位来自中小企业、企业团队、房地产公司和营销部门的专业人士。',
          '一个中小企业营销团队在培训后 30 天内把内容制作时间缩短 70%,质量不变。',
          'Google 评价 4.8/5。',
        ],
      },
    ],
    faqs: [
      { q: '这个企业 AI 培训可以 HRD Corp 报销吗?', a: '可以。Reese Tan 是 HRDC 认证培训师,工作坊可向 HRD Corp 报销。已注册 HRD Corp 的公司提交完整申请后,通常可拿回 80–100% 费用。' },
      { q: '企业内训 AI 课程多少钱?', a: '企业内训按团队报价,视人数、时长和定制程度而定,欢迎联系索取报价。' },
      { q: '最少要多少人?', a: '最少 10 人。可在您公司进行半天或全天培训。' },
      { q: '可以用中文上课吗?', a: '可以。Reese 可用中文或英文授课。' },
      { q: '团队需要付费 AI 工具吗?', a: '不需要。课程只用免费工具,如 Gemini、NotebookLM、Canva AI 和 Gamma。带笔记本电脑或手机即可。' },
    ],
    related: [
      { label: '马来西亚 HRDC 可报销 AI 培训', href: '/hrdc-claimable-ai-training-malaysia' },
      { label: '马来西亚 AI 视频剪辑工作坊', href: '/ai-video-editing-workshop-malaysia' },
      { label: '如何为 AI 培训申请 HRDCorp 报销', href: '/insights/how-to-claim-hrdcorp-ai-training-malaysia-2026' },
      { label: '马来西亚中小企业 AI 培训实战指南', href: '/insights/ai-training-malaysia-smes-guide' },
      { label: '为什么团队用了 AI 又放弃', href: '/insights/why-teams-stop-using-ai-malaysia' },
      { label: '马来西亚上班族的 10 个 AI 效率案例', href: '/insights/10-ai-use-cases-malaysian-office-workers' },
      { label: 'Mastering AI 课程大纲', href: '/training' },
    ],
    breadcrumb: '企业 AI 培训',
  },

  property: {
    path: '/ai-training-real-estate-agents',
    title: '从内容到成交：AI 房地产营销 | 陈俐亲 Reese Tan',
    description: 'Hartamas Academy 公开课,2027年1月12日。LPPEH 认可 5 CPD 学时,HRD Corp 可报销。标准价每人 RM399 / 可报销课程费每人 RM559。',
    eyebrow: '地产从业者专属',
    h1: 'Content to Closing: AI-Powered Real Estate Marketing',
    lead: '下一期公开课为 2027年1月12日（星期二）,上午 10:00 至下午 4:30,地点在八打灵再也 Hartamas 培训中心。主办单位为 Hartamas Academy,讲师为陈俐亲（Reese Tan）,数字营销策略顾问。课程获 LPPEH 认可 5 CPD 学时,并可向 HRD Corp 报销。标准价每人 RM399;HRD Corp 可报销课程费每人 RM559。',
    badges: ['5 CPD 学时', 'LPPEH 认可', 'HRD Corp 可报销', '2027年1月12日', 'Hartamas Academy'],
    facts: [
      { label: '课程', value: `${PUBLIC_COURSE.title}（${PUBLIC_COURSE.titleZh}）` },
      { label: '日期', value: PUBLIC_COURSE.dateZh },
      { label: '时间', value: PUBLIC_COURSE.timeZh },
      { label: '地点', value: PUBLIC_COURSE.venue },
      { label: 'CPD', value: PUBLIC_COURSE.cpdZh },
      { label: '资助', value: 'HRD Corp 可报销' },
      { label: '主办', value: PUBLIC_COURSE.organiser },
      { label: '讲师', value: PUBLIC_COURSE.trainerZh },
      { label: '对象', value: PUBLIC_COURSE.audienceZh },
      { label: '费用', value: PUBLIC_COURSE.priceZh },
      { label: '语言', value: '中文或英文' },
      {
        label: '报名',
        value: [{ href: PUBLIC_COURSE.registerUrl, label: 'Hartamas Academy 报名页' }],
      },
    ],
    poster: {
      src: PUBLIC_COURSE.posterSrc,
      alt: 'Hartamas Academy 官方海报：Content to Closing: AI-Powered Real Estate Marketing,2027年1月12日',
      caption: '官方海报：Content to Closing,2027年1月12日,Hartamas Academy。',
    },
    registerHref: PUBLIC_COURSE.registerUrl,
    heroCta: { primary: '报名 2027年1月12日课程', secondary: 'WhatsApp 询问' },
    closing: {
      heading: '要参加 2027年1月12日这一期吗?',
      text: '请通过 Hartamas Academy 报名 Content to Closing: AI-Powered Real Estate Marketing。2027年1月12日（星期二）,上午 10:00 – 下午 4:30。',
      primary: '前往 Hartamas Academy 报名',
      secondary: 'WhatsApp',
    },
    structuredData: { publicEvent: true },
    blocks: [
      {
        heading: '下一期公开课',
        intro: 'Hartamas Academy 公开课。请在 Hartamas Academy 页面报名。',
        items: [
          `课程名称：${PUBLIC_COURSE.title}（${PUBLIC_COURSE.titleZh}）`,
          `日期：${PUBLIC_COURSE.dateZh}`,
          `时间：${PUBLIC_COURSE.timeZh}`,
          `地点：${PUBLIC_COURSE.venue}`,
          `认证：${PUBLIC_COURSE.cpdZh}。HRD Corp 可报销。`,
          `主办：${PUBLIC_COURSE.organiser}`,
          `讲师：${PUBLIC_COURSE.trainerZh}`,
          `对象：${PUBLIC_COURSE.audienceZh}`,
          `费用：${PUBLIC_COURSE.priceZh}`,
        ],
        tail: [
          {
            kind: 'p',
            parts: [
              { href: PUBLIC_COURSE.registerUrl, label: '报名 2027年1月12日课程' },
              '。',
            ],
          },
        ],
      },
      {
        heading: '这门课适合谁?',
        items: [
          '对象：EA / PEA / PM / V / REN / 公众。',
          '想拿更多房源、更快回复客户的房地产经纪。',
          '想让整个团队用同一套 AI 工作流的公司负责人。',
          '每天花大量时间写报告和邮件的物业经理和估价师。',
          '需要 CPD 学时完成年度续期的经纪。',
        ],
      },
      {
        heading: '学完您能做什么?',
        items: [
          '几分钟写好 PropertyGuru 和 iProperty 的房源描述。',
          '用 AI 筛选 WhatsApp 客户,先打给认真的买家。',
          '一次录制,做出一个月的短视频。',
          '用 Canva AI 做房源图和社交帖,无需设计师。',
          '用 Gemini 和 NotebookLM 几秒内研究地区、项目或市场趋势。',
          '搭建一个用您自己语气写作的 AI 助手。',
        ],
      },
      {
        heading: 'CPD 学时和 HRD Corp 报销可以同时拿吗?',
        intro: '可以。课程同时获 LPPEH 认可和 HRD Corp 可报销。您在续期记录上拿到 5 CPD 学时,公司用 HRD Corp 税报销费用。往届学员用一天时间完成 CPD,还带走每天都用的工具。',
      },
      {
        heading: '以往办过哪些相关工作坊?',
        items: [
          'AI for Real Estate,Hartamas,2025 年 8 月。',
          'Real Estate AI Tools,Hartamas,2025 年 5 月。',
          'Sales Funnel Workshop(销售漏斗工作坊),八打灵再也,2025 年 1 月。',
        ],
      },
    ],
    faqs: [
      { q: '这门 AI 课程有 LPPEH CPD 学时吗?', a: '有。2027年1月12日这一期获 LPPEH 认可 5 CPD 学时。' },
      { q: '下一期公开课何时何地举行?', a: '2027年1月12日（星期二）,上午 10:00 – 下午 4:30,地点：Hartamas Training Centre, Level 13, Block A, Menara Prima, Jalan PJU 1/37, Dataran Prima, 47301 Petaling Jaya, Selangor D.E。' },
      { q: '课程费用多少?', a: '标准价每人 RM399 / HRD Corp 可报销课程费每人 RM559。到公司内训另行报价。' },
      { q: '谁可以参加?', a: '对象：EA / PEA / PM / V / REN / 公众。' },
      { q: '如何报名?', a: '请在 Hartamas Academy 的 Content to Closing: AI-Powered Real Estate Marketing 页面报名。', link: { label: 'Hartamas Academy 页面', href: PUBLIC_COURSE.registerUrl } },
      { q: '公司可以向 HRD Corp 报销吗?', a: '可以。课程可向 HRD Corp 报销,已注册 HRD Corp 的公司可报销费用,您同时拿到 CPD 学时。' },
      { q: '不擅长科技也能学吗?', a: '可以。课程专为没有技术背景的人设计。带笔记本电脑或手机即可,所有工具都免费。' },
      { q: '可以到我们公司内训吗?', a: '可以。内训最少 10 人,可安排半天或全天,中文或英文授课。' },
      { q: '会学哪些 AI 工具?', a: '免费工具如 Gemini、NotebookLM、Canva AI、Gamma、CapCut 和 ChatGPT,应用在房源、客户和内容上。' },
    ],
    related: [
      { label: '前往 Hartamas Academy 报名', href: PUBLIC_COURSE.registerUrl },
      { label: 'AI 房地产从业者指南(2026)', href: '/insights/ai-for-real-estate-professionals-malaysia-2026' },
      { label: '马来西亚房地产经纪必备 7 个免费 AI 工具', href: '/insights/7-free-ai-tools-malaysian-real-estate-agents-2026' },
      { label: '用 AI 写出 PropertyGuru 和 iProperty 排名靠前的房源描述', href: '/insights/ai-property-descriptions-propertyguru-iproperty-2026' },
      { label: 'AI WhatsApp 客户筛选实战指南', href: '/insights/ai-whatsapp-lead-qualification-malaysian-real-estate-2026' },
      { label: '房产经纪用 Codex × ChatCut 剪片', href: '/insights/ai-video-editing-property-agents-codex-chatcut' },
      { label: 'Codex vs ChatGPT vs Gemini:房地产经纪该选哪个?', href: '/insights/codex-vs-chatgpt-vs-gemini-malaysian-real-estate-2026' },
    ],
    breadcrumb: '房地产经纪 AI 培训',
  },

  course: {
    path: '/training',
    title: 'Mastering AI 课程,5 小时 HRDC 可报销 | Reese Tan',
    structuredData: { publicEvent: true },
    description: '掌握 AI:聪明的提示、锋利的写作、扎实的研究。5 小时实操 AI 课程,6 个模块、5 项成果。HRD Corp 可报销,LPPEH 5 CPD 学时。',
    eyebrow: '旗舰课程',
    h1: '掌握 AI:聪明的提示、锋利的写作、扎实的研究',
    lead: 'Mastering AI 是为职场人士设计的 5 小时实操 AI 课程。一次课用免费工具搭建真实的 AI 工作流,带走 5 项完成的成果。课程可向 HRD Corp 报销,并获 LPPEH 认可 5 CPD 学时。',
    badges: ['5 小时', 'HRD Corp 可报销', 'LPPEH 5 CPD 学时', 'EN / 中文', '笔记本或手机'],
    poster: {
      src: PUBLIC_COURSE.posterSrc,
      alt: 'Hartamas Academy 官方海报：Content to Closing: AI-Powered Real Estate Marketing,2027年1月12日',
      caption: '下一期公开课官方海报：Content to Closing,2027年1月12日。',
    },
    registerHref: PUBLIC_COURSE.registerUrl,
    heroCta: { primary: '报名 2027年1月12日课程', secondary: 'WhatsApp 询问' },
    closing: {
      heading: '参加下一期公开课',
      text: 'Content to Closing: AI-Powered Real Estate Marketing。2027年1月12日（星期二）,上午 10:00 – 下午 4:30,地点在八打灵再也 Hartamas 培训中心。',
      primary: '前往 Hartamas Academy 报名',
      secondary: 'WhatsApp',
    },
    facts: [
      { label: '时长', value: '5 小时(半天),或全天' },
      { label: '模块', value: '6 个实操模块' },
      { label: '成果', value: '5 项,课堂内完成' },
      { label: '语言', value: '中文或英文' },
      { label: '地点', value: '八打灵再也 Menara Prima 的 Hartamas 培训中心,或企业内训' },
      { label: '公开班', value: PUBLIC_COURSE.priceZh },
      { label: '下一期公开课', value: `${PUBLIC_COURSE.dateZh},${PUBLIC_COURSE.timeZh}` },
      { label: '证书', value: '每位学员获得完成证书' },
    ],
    blocks: [
      {
        heading: '6 个模块是什么?',
        ordered: true,
        items: [
          'AI 基础与思维:理解 AI 工具真正的工作原理。',
          'AI 提示基础:学会 RTOF 公式,带走 10 个现成提示词。',
          '智能提示技巧:更快研究竞品、趋势和客户。',
          'AI 工作流搭建:挑出 5 个不再手动做的日常任务。',
          'Canva + AI 设计:无需设计师也能做图、社交帖和广告视觉。',
          'AI 智能体与技能:搭建记得您工作方式的 AI 助手。',
        ],
      },
      {
        heading: '您会带走什么?',
        ordered: true,
        items: [
          '10 个日常任务的复制即用 AI 提示模板。',
          '一个搭建并测试好的个人 AI 助手(Gemini Gem)。',
          '一个可用于业务的 Canva 视觉模板。',
          '一份用您自己内容搭建的 Gamma 演示。',
          '一份下周的 5 任务 AI 行动计划。',
        ],
      },
      {
        heading: '谁来教?',
        intro: 'Reese Tan,HRDC 认证培训师,拥有 15 年以上中小企业增长、企业营销、数字广告和内容策略经验。Reese 是全职营销人,不是技术顾问,已培训 500+ 位专业人士。',
      },
      {
        heading: '怎么参加?',
        items: [
          '企业内训:最少 10 人,HRD Corp 可报销。',
          '房地产公司:同一课程,附 5 LPPEH CPD 学时。',
          `下一期公开课：${PUBLIC_COURSE.title}（${PUBLIC_COURSE.titleZh}）,${PUBLIC_COURSE.dateZh},${PUBLIC_COURSE.timeZh},八打灵再也 Hartamas 培训中心。${PUBLIC_COURSE.priceZh}。`,
        ],
      },
    ],
    faqs: [
      { q: 'Mastering AI 课程多长?', a: '核心课程 5 小时,以半天进行。企业内训也可安排全天。' },
      { q: 'Mastering AI 课程可以 HRD Corp 报销吗?', a: '可以。课程可向 HRD Corp 报销,并为地产从业者提供 LPPEH 认可的 5 CPD 学时。' },
      { q: '需要付费 AI 订阅吗?', a: '不需要。所有练习都用免费工具,如 Gemini、NotebookLM、Canva AI 和 Gamma。带笔记本电脑或手机即可。' },
      { q: '课程用中文教吗?', a: '可选中文或英文授课。' },
      { q: '公开班多少钱?', a: `下一期 Hartamas Academy 公开课为 ${PUBLIC_COURSE.title},${PUBLIC_COURSE.dateZh}。${PUBLIC_COURSE.priceZh}。企业内训另行报价。` },
      { q: '有证书吗?', a: '有。每位学员获得完成证书和个人 AI 行动计划。' },
    ],
    related: [
      { label: '报名：Content to Closing,2027年1月12日', href: PUBLIC_COURSE.registerUrl },
      { label: '为团队安排企业 AI 培训', href: '/corporate-ai-training' },
      { label: '房地产经纪 AI 培训(LPPEH CPD)', href: '/ai-training-real-estate-agents' },
      { label: '如何为 AI 培训申请 HRDCorp 报销', href: '/insights/how-to-claim-hrdcorp-ai-training-malaysia-2026' },
      { label: '马来西亚上班族的 10 个 AI 效率案例', href: '/insights/10-ai-use-cases-malaysian-office-workers' },
      { label: '我让 AI 帮我规划槟城行程', href: '/insights/i-let-ai-plan-my-penang-trip' },
    ],
    breadcrumb: 'Mastering AI 课程',
  },

  consultation: {
    path: '/consultation',
    title: '一对一 AI 咨询 | 按您的工作流程来',
    description: '一个人学 AI，用一对一咨询。先做 1–2 小时诊断，看清您的日常工作流程和资料放在哪里，找出最花时间的一步，再一起定计划。中文或英文，只用免费 AI 工具。',
    eyebrow: '一对一 AI 咨询',
    h1: '一对一 AI 咨询：按您自己的工作流程来学 AI',
    lead: '想用 AI 帮您处理日常工作，但只有您一个人？我不开只有一个人的课。一个人来学，就用一对一咨询：从您每天实际在做的工作出发，先看清楚您现在怎么做，再一步一步把 AI 放进您的工作流程。全程可以用中文或英文，只用免费 AI 工具。',
    badges: ['一对一', '线上进行', '先做 1–2 小时诊断', '中文 / 英文', '免费 AI 工具'],
    facts: [
      { label: '形式', value: '一对一咨询，线上进行' },
      { label: '第一步', value: '1–2 小时诊断' },
      { label: '之后', value: '按计划进行，需要时再约下一次' },
      { label: '付款', value: '每次上课前付款' },
      { label: '语言', value: '中文或英文' },
      { label: '工具', value: '免费 AI 工具，例如 ChatGPT、Gemini' },
    ],
    blocks: [
      {
        heading: '一对一咨询适合谁？',
        items: [
          [{ strong: '生意老板：' }, ' 每天要整理资料、更新价钱、写报表，想把这些工作做得更快、更有条理。'],
          [{ strong: '个体经营者（一人公司、小店）：' }, ' 大小事都自己来，想找人按您的实际情况一步一步带。'],
          [{ strong: '想改善自己工作流程的上班族：' }, ' 想把每天重复的整理、记录、写东西的工作交给 AI 帮忙。'],
        ],
        tail: [
          { kind: 'p', parts: ['例如：'] },
          {
            kind: 'list',
            items: [
              '五金店老板，想更新 price list、整理库存记录、写产品特点。',
              '房地产经纪，想写楼盘描述、整理客户资料。',
            ],
          },
          {
            kind: 'p',
            parts: [
              { strong: '如果您是团队：' },
              ' 小班 10 人起开课。公司安排员工参加的企业内训，可以向 HRD Corp 报销，详见',
              { href: '/corporate-ai-training', label: '企业 AI 内训' },
              '。',
            ],
          },
        ],
      },
      {
        heading: '一对一咨询怎么进行？',
        ordered: true,
        items: [
          [{ strong: '先聊一聊（免费，30 分钟）：' }, ' 预约 30 分钟免费咨询，或 WhatsApp 我，简单说说您的工作和想解决的问题。'],
          [{ strong: '诊断（1–2 小时）：' }, ' 一起看您真实的日常工作流程，了解您的资料放在哪里（例如笔记本、Excel 或 Google Sheets），找出最花时间的那一步。'],
          [{ strong: '一起定计划：' }, ' 根据诊断的结果，决定先从哪一步开始、用什么方法，以及之后需要几次。'],
          [{ strong: '按计划继续：' }, ' 需要时再约下一次，每次完成一部分。每次上课前付款。'],
        ],
      },
      {
        heading: '可以请我帮您做什么？',
        items: [
          [{ strong: '整理资料：' }, ' 把零散的货物、客户或工作记录整理成清楚的表格。'],
          [{ strong: '比较 price list：' }, ' 对照不同来源的价钱表，找出差异和需要更新的地方。'],
          [{ strong: '写产品描述或楼盘描述：' }, ' 根据您提供的资料，写出清楚的描述初稿。'],
          [{ strong: '写报表和摘要：' }, ' 把资料或长文件整理成重点清楚的报表或摘要。'],
          [{ strong: '整理工作流程：' }, ' 看清楚每一步怎么做、哪里最花时间，决定哪些步骤可以交给 AI。'],
        ],
      },
      {
        heading: 'AI 做不到什么？',
        intro: '先说清楚，免得您有不切实际的期待：',
        items: [
          [{ strong: 'AI 不是库存系统。' }, ' 它不会自己知道仓库里实际有多少货。它能帮您整理记录、比较 price list、写描述和摘要，但库存还是要靠准确的进出货记录。'],
          [{ strong: 'AI 会出错。' }, ' 它有时会看错数字或补上不存在的内容，所以 AI 做出来的东西，最后还是要您自己检查。'],
          [{ strong: '工具不能代替流程。' }, ' 如果资料本身很乱，先把资料和工作步骤整理清楚，AI 才帮得上忙。这也是为什么我们先做诊断。'],
        ],
      },
    ],
    faqs: [
      { q: '只有我一个人，可以上课吗？', a: '可以，但不是开课，而是一对一咨询。我不开只有一个人的课；一个人来学，就用一对一咨询，内容按您自己的工作流程和资料来安排。' },
      { q: '一对一咨询怎么开始？', a: '先做一次 1–2 小时的诊断。我们一起看您的日常工作流程，了解您的资料放在哪里，找出最花时间的那一步，然后一起定计划。之后需要时，再约下一次。' },
      { q: '需要付费的 AI 工具吗？', a: '不需要。咨询只用免费 AI 工具，例如 ChatGPT 和 Gemini，线上进行，准备好笔记本电脑或手机就可以。' },
      { q: '可以用中文吗？', a: '可以。一对一咨询可以用中文或英文进行。' },
      { q: '我们有几个人想一起学，怎么办？', a: '小班 10 人起开课。如果是公司安排员工参加的企业内训，可以向 HRD Corp 报销，详见企业 AI 内训。', link: { label: '企业 AI 内训', href: '/corporate-ai-training' } },
    ],
    relatedHeading: '相关阅读',
    related: [
      { label: 'AI 能帮我做哪些日常工作？马来西亚 6 个行业实例', href: '/insights/ai-daily-workflows-malaysia-industries' },
      { label: '企业 AI 内训', href: '/corporate-ai-training' },
      { label: 'Mastering AI 课程', href: '/training' },
    ],
    breadcrumb: '一对一 AI 咨询',
    heroCta: { primary: '预约 30 分钟免费咨询', secondary: 'WhatsApp 我' },
    closing: {
      heading: '想先聊聊您的工作流程？',
      text: '预约 30 分钟免费咨询，告诉我您每天最花时间的是哪一步。',
      primary: '预约 30 分钟免费咨询',
      secondary: 'WhatsApp 我：+60 16-335 6790',
    },
    plainWhatsApp: true,
  },
};

// [CHECK] Not used on the pages because the site gives conflicting or no figures:
//   - Google review count and a link to the Google Business Profile.

function isExtraService(key: ServiceKey): key is ExtraServiceKey {
  return key === 'video' || key === 'hrdc';
}

export function getService(locale: Locale, key: ServiceKey): ServiceCopy {
  if (isExtraService(key)) return (locale === 'zh' ? extraZh : extraEn)[key];
  return (locale === 'zh' ? zh : en)[key as Exclude<ServiceKey, ExtraServiceKey>];
}

export const SERVICE_PATHS = [
  ...Object.values(en).map((s) => s.path),
  ...Object.values(extraEn).map((s) => s.path),
];
export const WHATSAPP_URL = WA;
