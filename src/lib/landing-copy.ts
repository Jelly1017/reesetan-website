// Approved copy for the AI video workshop and HRD Corp claimable training
// landing pages. Do not invent prices, ratings, Malay-language claims, or
// HRD Corp / CPD claims on the video workshop page.

import type { ServiceCopy } from './services';

const WA = 'https://wa.me/60163356790';
const HRDC_CERT = 'https://www.reesetan.com/certifications/hrdc-cert-redacted.pdf';

export type ExtraServiceKey = 'video' | 'hrdc';

export const extraEn: Record<ExtraServiceKey, ServiceCopy> = {
  video: {
    path: '/ai-video-editing-workshop-malaysia',
    title: 'AI Video Editing Workshop Malaysia | Done-for-You AI Video | Reese Tan',
    description:
      'A 1-day hands-on AI video editing workshop and a done-for-you AI video package in Malaysia by HRDC-accredited AI trainer Reese Tan. Director-level Skills (storyboard, camera movement, pacing) turn real photos into cinematic vertical videos, no face on camera needed. For camera-shy property agents, business owners and marketing teams.',
    eyebrow: 'AI Video Workshop',
    h1: 'AI Video Editing Workshop in Malaysia: 1-Day Hands-on Workshop & Done-for-You AI Video Package',
    lead: [
      'Reese Tan (陈俐亲), an HRDC-accredited AI trainer in Malaysia, offers two AI video options. The ',
      { strong: 'Done-for-You AI Video Package' },
      ': you send real photos and details, and we deliver vertical short videos ready to post. The ',
      { strong: '1-Day Hands-on AI Video Editing Workshop' },
      ': in one day, we guide you step by step to make your own short videos. Both are for camera-shy property agents who have no time to film, and for business owners and marketing teams who want to post short videos consistently. Both put director-level Skills (storyboarding, camera movement and pacing) into the AI workflow, so a video is more than moving photos: it has motion, rhythm and your personal brand. WhatsApp us for details.',
    ],
    badges: ['1-day workshop', 'Done-for-you package', 'No face on camera', '9:16 vertical'],
    facts: [
      { label: 'Led by', value: 'Reese Tan (陈俐亲), HRDC-accredited AI trainer, 15+ years in marketing' },
      { label: 'Location', value: 'Malaysia' },
      { label: 'Option A', value: 'Done-for-You AI Video Package: you provide the material, we deliver finished videos' },
      { label: 'Option B', value: '1-Day AI Video Editing Workshop: make your own, guided step by step' },
      { label: 'For', value: 'Camera-shy or time-poor property agents, business owners, marketing teams' },
      { label: 'On camera', value: 'No face on camera needed' },
      { label: 'Output', value: '9:16 vertical, for Reels, TikTok, Xiaohongshu and Shorts' },
      { label: 'Fee', value: 'WhatsApp us for details' },
    ],
    blocks: [
      {
        heading: 'Who is this AI video course for?',
        items: [
          [
            { strong: 'Camera-shy property agents' },
            " who don't like talking to a camera but want short videos to bring in enquiries.",
          ],
          [
            { strong: 'Agents with no time to film' },
            ', who spend their days on viewings and clients, then still have to edit, caption and resize.',
          ],
          [
            { strong: 'Business owners and SMEs' },
            ' who want their brand on short-video platforms without hiring a film crew.',
          ],
          [
            { strong: 'Marketing teams' },
            ' that need a steady flow of short videos instead of stopping after two or three posts.',
          ],
        ],
      },
      {
        heading: 'Why do the same photos produce such different videos?',
        intro: [
          'Today, turning photos into moving clips is something almost anyone can do with an AI app. When everyone uses the same tools, the tool is no longer the advantage. From first principles, what decides the result is ',
          { strong: 'strategy' },
          ': how you direct the AI.',
        ],
        tail: [
          { kind: 'p', parts: ['Behind a good short video is the way a director thinks:'] },
          {
            kind: 'list',
            items: [
              [
                { strong: 'Storyboarding:' },
                ' decide what viewers see in the first few seconds, in what order you guide them through, and where it ends.',
              ],
              [
                { strong: 'Camera movement:' },
                ' how the shot pushes in, pans or pulls back so the scene feels comfortable and focused.',
              ],
              [
                { strong: 'Pacing:' },
                ' how long each shot stays and when to cut, so people watch to the end instead of scrolling away.',
              ],
            ],
          },
          {
            kind: 'p',
            parts: [
              'We organise this director thinking into reusable ',
              { strong: 'Skills' },
              ' and build them into the AI video workflow. Our approach combines next-generation AI footage generation (such as Wan 3.0) with AI-assisted editing (such as Codex), with the director Skills built into the workflow. How exactly they fit together, and what is inside the Skills, we won\'t unpack here. The fastest way to see the result is to ask us or look at finished videos.',
            ],
          },
        ],
      },
      {
        heading: 'What will your short videos look like?',
        items: [
          [{ strong: 'Motion:' }, ' still photos become smooth shots with camera movement.'],
          [{ strong: 'Clarity:' }, ' key facts you have checked are shown clearly as captions.'],
          [{ strong: 'Rhythm:' }, ' holds and cuts follow short-video pacing.'],
          [{ strong: 'Your brand:' }, ' your name, contact and brand details at the start or end.'],
          [{ strong: 'Right format:' }, ' made directly in 9:16 vertical.'],
        ],
        tail: [
          { kind: 'p', parts: ['You never need to stand in front of the camera.'] },
          { kind: 'h3', text: 'Three faceless short-video formats' },
          {
            kind: 'list',
            ordered: true,
            items: [
              [
                { strong: 'Product or listing highlights:' },
                ' real photos turned into moving shots, with captions of checked details.',
              ],
              [
                { strong: 'Explainers:' },
                ' introduce an area, a process or a service, using material you prepared, not facts invented by AI.',
              ],
              [
                { strong: 'Customer FAQs:' },
                ' pick the questions customers ask most and answer them with captions, cards or your own voice-over.',
              ],
            ],
          },
        ],
      },
      {
        heading: 'Done-for-you package or 1-day workshop: which fits you?',
        tail: [
          {
            kind: 'table',
            headers: ['', 'Option A: Done-for-You AI Video Package', 'Option B: 1-Day AI Video Editing Workshop'],
            rows: [
              [
                'Best for',
                'Busy agents, owners or teams who want to save time',
                'Individuals or teams who want to master the workflow',
              ],
              [
                'What you do',
                'Send real photos, details and key points',
                'Follow along and make it yourself, step by step',
              ],
              [
                'What you get',
                'Short videos made with the director-thinking workflow, ready to post',
                'Learn to use the director Skills in your own workflow, from photos to finished video',
              ],
              [
                'How to find out more',
                [{ href: WA, label: 'WhatsApp for package details' }],
                [{ href: WA, label: 'WhatsApp for workshop details' }],
              ],
            ],
          },
          {
            kind: 'p',
            parts: [
              'A simple rule: if you want to keep your time for clients and work, choose Option A. If you want to master it so you can make every future video yourself, choose Option B.',
            ],
          },
          {
            kind: 'p',
            parts: [
              'If your company or agency team has 10 or more people, you can also look at ',
              { href: '/corporate-ai-training', label: 'corporate AI training' },
              ", run in-house around your team's real work.",
            ],
          },
        ],
      },
      {
        heading: 'What should you watch out for with AI video?',
        intro: 'AI can make a video look better, but it must not change what a product or property really looks like.',
        items: [
          "Don't use AI to add renovation or features that don't exist, or to change the view outside.",
          'Size, price, distance and other facts must come from checked, real information.',
          'Label any image that AI has staged or edited, and have a person review the whole video before posting.',
        ],
        tail: [
          {
            kind: 'note',
            parts: ['General guidance only, not legal advice. Check the advertising rules for your industry before publishing.'],
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Where can I find an AI video editing workshop in Malaysia?',
        a: 'Reese Tan (陈俐亲) runs a 1-Day AI Video Editing Workshop in Malaysia. In one day, she guides you step by step to build director-level Skills into your own AI video workflow and make your own short video. WhatsApp us for details.',
        parts: [
          'Reese Tan (陈俐亲) runs a 1-Day AI Video Editing Workshop in Malaysia. In one day, she guides you step by step to build director-level Skills into your own AI video workflow and make your own short video. ',
          { href: WA, label: 'WhatsApp us' },
          ' for details.',
        ],
      },
      {
        q: 'Is there an AI video course for property agents in Malaysia?',
        a: "Yes. The 1-Day AI Video Editing Workshop suits property agents and shows how to turn real listing photos into vertical short videos. If you'd rather not make them yourself, the Done-for-You AI Video Package is the alternative. Background: Camera-shy? Director Skills and AI for property agent short videos.",
        parts: [
          'Yes. The 1-Day AI Video Editing Workshop suits property agents and shows how to turn real listing photos into vertical short videos. If you\'d rather not make them yourself, the Done-for-You AI Video Package is the alternative. Background: ',
          {
            href: '/insights/ai-video-for-camera-shy-property-agents-malaysia',
            label: 'Camera-shy? Director Skills and AI for property agent short videos',
          },
          '.',
        ],
      },
      {
        q: "I'm camera-shy. Can I still make cinematic short videos?",
        a: 'Yes. Real photos, director-level storyboarding, camera movement and pacing, plus captions, cards or your own voice-over, can make a short video without showing your face.',
      },
      {
        q: 'I have no technical or editing experience. Can I learn this?',
        a: "The workflow is designed for people who are not technical, and the 1-day workshop guides you step by step. If you don't want to learn at all, we can make the videos for you.",
      },
      {
        q: 'How much do the package and the workshop cost?',
        a: 'It depends on the option and your needs. Please WhatsApp us on +60 16-335 6790 for video package and 1-day workshop details.',
        parts: [
          'It depends on the option and your needs. Please ',
          { href: WA, label: 'WhatsApp us on +60 16-335 6790' },
          ' for video package and 1-day workshop details.',
        ],
      },
    ],
    relatedHeading: 'Related reading',
    related: [
      {
        label: 'Camera-shy? Director Skills and AI for property agent short videos',
        href: '/insights/ai-video-for-camera-shy-property-agents-malaysia',
      },
      { label: 'Corporate AI Training, HRDC Claimable', href: '/corporate-ai-training' },
      { label: 'AI Training for Property Agents', href: '/ai-training-real-estate-agents' },
    ],
    breadcrumb: 'AI Video Editing Workshop',
    heroCta: {
      primary: 'Book a free 30-min consultation',
      secondary: 'WhatsApp us for video package and 1-day workshop details: +60 16-335 6790',
    },
    closing: {
      heading: 'Want your short videos to look cinematic?',
      text: "Whether you want to save time and let us make them, or learn this director-thinking workflow yourself, WhatsApp us on +60 16-335 6790 for video package and 1-day workshop details. Not sure which option suits you? Book a free 30-minute consultation.",
      primary: 'Book a free 30-minute consultation',
      secondary: 'WhatsApp us on +60 16-335 6790',
    },
    plainWhatsApp: true,
    structuredData: {
      course: {
        name: '1-Day Hands-on AI Video Editing Workshop',
        description:
          'A 1-day hands-on AI video editing workshop in Malaysia. Director-level Skills for storyboarding, camera movement and pacing turn real photos into cinematic vertical videos, with no face on camera needed.',
        timeRequired: 'P1D',
        teaches: [
          'Storyboarding for short videos',
          'Camera movement in AI video',
          'Pacing for vertical short videos',
          'Turning real photos into 9:16 videos',
        ],
      },
      service: {
        name: 'Done-for-You AI Video Package',
        description:
          'Send real photos and details, and receive vertical short videos ready to post. Made with director-level Skills for storyboarding, camera movement and pacing. No face on camera needed.',
        serviceType: 'AI video production',
      },
    },
  },

  hrdc: {
    path: '/hrdc-claimable-ai-training-malaysia',
    title: 'HRD Corp Claimable AI Training Malaysia (English & Mandarin) | In-house, 10+ Pax | Reese Tan',
    description:
      "HRDC-accredited AI trainer Reese Tan (陈俐亲) delivers HRD Corp claimable corporate AI training in Malaysia, taught in English or Mandarin Chinese, for in-house groups from 10 pax, tailored to your team's real work. For SMEs, marketing, sales and real estate teams.",
    eyebrow: 'HRD Corp Claimable',
    h1: 'HRD Corp Claimable AI Training in Malaysia (English & Mandarin)',
    lead: [
      'Reese Tan (陈俐亲) is an ',
      { href: HRDC_CERT, label: 'HRDC-accredited AI trainer' },
      ' in Malaysia who delivers ',
      { strong: 'HRD Corp claimable' },
      ', hands-on corporate AI training, taught in ',
      { strong: 'English or Mandarin Chinese' },
      '. Sessions run in-house at your office, ',
      { strong: 'starting from 10 participants' },
      ", as a half day or full day, and are tailored to your team's real workflows. It suits SMEs and marketing, sales and real estate teams. HRD Corp registered companies that file a complete application can usually claim back most or all of the fee.",
    ],
    badges: ['HRD Corp Claimable', 'English / Mandarin', 'Min 10 pax', 'Half / Full day', 'In-house'],
    facts: [
      {
        label: 'Trainer',
        value: [
          'Reese Tan (陈俐亲), ',
          { href: HRDC_CERT, label: 'HRDC-accredited trainer' },
        ],
      },
      { label: 'Location', value: 'Malaysia, in-house at your office' },
      { label: 'Language', value: 'English or Mandarin Chinese' },
      { label: 'Group size', value: 'Minimum 10 participants' },
      { label: 'Length', value: 'Half day or full day' },
      { label: 'Funding', value: 'HRD Corp claimable' },
      { label: 'Tools', value: 'Free tools only: Gemini, NotebookLM, Canva AI, Gamma' },
      { label: 'Fee', value: 'Quoted per group: contact us for a quote' },
    ],
    blocks: [
      {
        heading: 'Who is this HRD Corp claimable AI training for?',
        items: [
          [{ strong: 'SME owners' }, ' who want their team to do more with the same headcount.'],
          [{ strong: 'HR and L&D managers' }, ' looking for an HRD Corp claimable AI course.'],
          [
            'Companies that want training in ',
            { strong: 'Mandarin Chinese' },
            ' so the team follows and applies it more easily.',
          ],
          [
            { strong: 'Marketing, sales and admin teams' },
            ' who spend hours on writing, research and reports.',
          ],
          [{ strong: 'Real estate teams' }, ' that want to use AI in daily work.'],
          [{ strong: 'Teams with no tech background.' }, ' If you can use WhatsApp, you can do this.'],
        ],
      },
      {
        heading: 'What will your team learn?',
        intro: [
          'The workshop follows the ',
          { href: '/training', label: 'Mastering AI programme' },
          ", adapted to your industry and daily tasks, and focuses on your team's real workflows:",
        ],
        ordered: true,
        items: [
          [{ strong: 'AI foundations and mindset:' }, ' how AI tools actually work.'],
          [{ strong: 'AI prompting basics:' }, ' the RTOF formula, plus 10 ready-made prompts for your work.'],
          [{ strong: 'Smart prompting:' }, ' research competitors, trends and customers in minutes.'],
          [{ strong: 'AI workflow set-up:' }, ' pick 5 daily tasks you will never do by hand again.'],
          [{ strong: 'Canva + AI design:' }, ' graphics, social posts and ad visuals without a designer.'],
          [{ strong: 'AI agents and skills:' }, ' build an assistant that knows your work and brand voice.'],
        ],
        tail: [
          { kind: 'h3', text: 'What does your team walk out with?' },
          {
            kind: 'list',
            items: [
              '10 copy-paste AI prompt templates for daily work tasks.',
              'A personal AI assistant (Gemini Gem), set up and tested.',
              'A Canva visual template ready to reuse.',
              'A Gamma presentation built from your own content.',
              'A written 5-task AI action plan for the week ahead.',
              'A certificate of completion for every participant.',
            ],
          },
        ],
      },
      {
        heading: 'How does the HRD Corp claim work?',
        intro:
          'If your company pays the HRD Corp levy, you can usually claim back most or all of the fee. Reese handles the e-TRiS paperwork; your HR team signs off.',
        ordered: true,
        items: [
          'Check your HRD Corp balance in e-TRiS.',
          'Agree the date, group size and outline with Reese.',
          'Your HR team submits the grant application before the training date.',
          'Run the training, with attendance records for every participant.',
          'File the claim with the invoice and attendance documents.',
        ],
        tail: [
          {
            kind: 'p',
            parts: [
              'Before booking any AI course, check the provider, programme number, trainer accreditation and course length. Full checklist: ',
              {
                href: '/insights/hrdc-claimable-ai-course-checklist',
                label: 'HRDC Claimable AI Course: 7 Checks Before You Book',
              },
              '. Step-by-step guide: ',
              {
                href: '/insights/how-to-claim-hrdcorp-ai-training-malaysia-2026',
                label: 'How to claim HRDCorp for AI training',
              },
              '.',
            ],
          },
          {
            kind: 'note',
            parts: ['Rules change. Confirm in e-TRiS or with HRD Corp before you apply.'],
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Is there an HRDC claimable AI course in Malaysia?',
        a: 'Yes. Reese Tan (陈俐亲) is an HRDC Accredited Trainer, and the corporate AI training workshop is HRD Corp claimable. HRD Corp registered companies can typically claim back 80–100% of the fee after filing a clean claim.',
      },
      {
        q: 'Is there Mandarin-language HRDC AI training in Malaysia? (马来西亚中文 HRDC AI 培训)',
        a: 'Yes. Reese teaches in English or Mandarin Chinese, so you can pick the language that suits your team. The course is HRD Corp claimable in-house training.',
      },
      {
        q: 'Can companies in Kuala Lumpur book a corporate AI workshop?',
        a: "Yes. Training is delivered in-house at your office, as a half day or a full day, for groups of at least 10, and is adapted to your team's actual work.",
      },
      {
        q: 'What is the minimum group size?',
        a: 'The minimum is 10 participants.',
      },
      {
        q: 'How much does corporate AI training cost?',
        a: 'In-house workshops are quoted per group. The fee depends on group size, length and how much the content is tailored to your team, so contact us for a quote.',
      },
    ],
    relatedHeading: 'Related reading',
    related: [
      { label: 'Corporate AI Training, HRDC Claimable', href: '/corporate-ai-training' },
      { label: 'HRDC Claimable AI Course: 7 Checks Before You Book', href: '/insights/hrdc-claimable-ai-course-checklist' },
      { label: 'AI training for SMEs in Malaysia: the practical guide', href: '/insights/ai-training-malaysia-smes-guide' },
      { label: 'AI Training for Property Agents', href: '/ai-training-real-estate-agents' },
    ],
    breadcrumb: 'HRD Corp Claimable AI Training',
    heroCta: {
      primary: 'Book a free 30-min consultation',
      secondary: 'WhatsApp us for course details: +60 16-335 6790',
    },
    closing: {
      heading: 'Ready to plan HRD Corp claimable AI training for your team?',
      text: "WhatsApp us on +60 16-335 6790 with your team size, preferred language and the work problems you want to solve, and we'll send course details and a quote. Or book a free 30-minute consultation. Mon–Fri, 9:00–18:00 MYT.",
      primary: 'Book a free 30-minute consultation',
      secondary: 'WhatsApp us on +60 16-335 6790',
    },
    plainWhatsApp: true,
    structuredData: {
      course: {
        name: 'HRD Corp Claimable AI Training Malaysia',
        description:
          "HRD Corp claimable, hands-on corporate AI training in Malaysia, taught in English or Mandarin Chinese, for in-house groups from 10 participants, tailored to the team's real work.",
        teaches: [
          'AI foundations and mindset',
          'AI prompting using the RTOF formula',
          'Smart prompting for research',
          'AI workflow set-up',
          'Canva + AI design',
          'AI agents and skills',
        ],
      },
    },
  },
};

export const extraZh: Record<ExtraServiceKey, ServiceCopy> = {
  video: {
    path: '/ai-video-editing-workshop-malaysia',
    title: '马来西亚 AI 视频剪辑一日工作坊 | 代做 AI 视频配套 | 陈俐亲 Reese Tan',
    description:
      '马来西亚 AI 视频剪辑一日工作坊与代做 AI 视频配套，由 HRDC 认证 AI 培训师陈俐亲（Reese Tan）主理。用「导演思维」技能包（分镜、运镜、节奏），把真实照片做成不用露脸、有大片感的竖屏短视频。适合怕出镜的房产经纪、老板和营销团队。',
    eyebrow: 'AI 视频工作坊',
    h1: '马来西亚 AI 视频剪辑一日工作坊与代做 AI 视频配套',
    lead: [
      '马来西亚 HRDC 认证 AI 培训师陈俐亲（Reese Tan）提供两种 AI 视频服务：一是',
      { strong: '代做 AI 视频配套' },
      '，你提供真实照片和资料，我们做好可以直接发布的竖屏短视频；二是',
      { strong: '一日 AI 视频剪辑工作坊' },
      '，一天之内一步一步带你亲手做出自己的短视频。两者都适合怕出镜、没时间拍片的房产经纪，以及想持续产出短视频的老板和营销团队。两种方案都把「导演思维」技能包（分镜、运镜、节奏）放进 AI 流程，让视频不只是照片会动，而是有画面动感、有节奏、有个人品牌。详情可 WhatsApp 询问。',
    ],
    badges: ['一日工作坊', '代做配套', '不需要露脸', '9:16 竖屏'],
    facts: [
      { label: '主理人', value: '陈俐亲（Reese Tan），HRDC 认证 AI 培训师，做营销超过 15 年' },
      { label: '地点', value: '马来西亚' },
      { label: '方案 A', value: '代做 AI 视频配套：你提供资料，我们做好成品' },
      { label: '方案 B', value: '一日 AI 视频剪辑工作坊：跟着一步一步亲手做' },
      { label: '适合谁', value: '怕出镜或没时间拍片的房产经纪、老板、营销团队' },
      { label: '出镜', value: '不需要露脸' },
      { label: '成品尺寸', value: '9:16 竖屏，适合 Reels、TikTok、小红书和 Shorts' },
      { label: '费用', value: '请 WhatsApp 询问详情' },
    ],
    blocks: [
      {
        heading: '谁适合这个 AI 视频课程？',
        items: [
          [{ strong: '怕出镜的房产经纪：' }, ' 不习惯对着镜头讲话，但想用短视频带来询问。'],
          [{ strong: '没时间拍片的经纪：' }, ' 天天带看、跟进客户，拍完还要剪、加字幕、调成竖屏。'],
          [{ strong: '老板和中小企业：' }, ' 想让品牌出现在短视频平台，但不想请一整支拍摄团队。'],
          [{ strong: '营销团队：' }, ' 需要稳定、持续地产出短视频，而不是发了两三支就停。'],
        ],
      },
      {
        heading: '为什么同样的照片，做出来的视频差那么多？',
        intro: [
          '今天，把照片变成会动的短片，几乎人人下载一个 AI app 就能做到。当大家都用同样的工具，工具就不再是优势。从根本看，决定胜负的是',
          { strong: '策略' },
          '：你怎样指挥 AI。',
        ],
        tail: [
          { kind: 'p', parts: ['一支好看的短视频，背后是导演的思考方式：'] },
          {
            kind: 'list',
            items: [
              [{ strong: '分镜：' }, ' 先想清楚开头几秒给观众看什么、接下来按什么顺序带观众看、最后停在哪里。'],
              [{ strong: '运镜：' }, ' 镜头怎样推进、平移或拉远，才能让画面舒服、有重点。'],
              [{ strong: '节奏：' }, ' 每个画面停留多久、什么时候切换，才能让人愿意看完，而不是滑走。'],
            ],
          },
          {
            kind: 'p',
            parts: [
              '我们把这些「导演思维」整理成可以重复使用的',
              { strong: '技能包' },
              '，放进 AI 视频流程里。我们的做法，是把新一代 AI 画面生成（例如 Wan 3.0）和 AI 自动剪辑（例如 Codex）结合起来，再把导演思维技能包装进流程里。具体怎样搭配、技能包里有什么，这里先不展开，欢迎直接问我们或看看成品。',
            ],
          },
        ],
      },
      {
        heading: '你会得到什么样的短视频？',
        items: [
          [{ strong: '画面会动：' }, ' 静态照片变成有镜头移动的流畅画面。'],
          [{ strong: '看得清楚：' }, ' 你核对过的重点，用字幕清楚标出来。'],
          [{ strong: '节奏顺：' }, ' 按短视频的节奏安排停留和切换。'],
          [{ strong: '有你的样子：' }, ' 开头或结尾加上你的名字、联络方式和品牌资料。'],
          [{ strong: '尺寸对：' }, ' 直接做成 9:16 竖屏。'],
        ],
        tail: [
          { kind: 'p', parts: ['全程不需要你站在镜头前面。'] },
          { kind: 'h3', text: '三种不用露脸的短视频方向' },
          {
            kind: 'list',
            ordered: true,
            items: [
              [{ strong: '产品或房源亮点：' }, ' 用真实照片做出有动感的画面，加上核对过的资料字幕。'],
              [{ strong: '讲解类：' }, ' 介绍一个地区、一个流程或一个服务，内容来自你整理好的资料，不让 AI 自己编。'],
              [{ strong: '客户常见问题：' }, ' 挑出客户最常问的问题，用字幕、图卡或你自己录的旁白来回答。'],
            ],
          },
        ],
      },
      {
        heading: '代做配套和一日工作坊，怎么选？',
        tail: [
          {
            kind: 'table',
            headers: ['', '方案 A：代做 AI 视频配套', '方案 B：一日 AI 视频剪辑工作坊'],
            rows: [
              ['适合谁', '忙着工作、想省时间的经纪、老板或团队', '想自己掌握这套流程的个人或团队'],
              ['你要做什么', '提供真实照片、资料和想讲的重点', '跟着我们一步一步亲手做'],
              [
                '你会得到什么',
                '用导演思维流程做好、可以直接发布的短视频',
                '学会把导演思维技能包用进自己的流程，从照片做到成品',
              ],
              [
                '怎么了解详情',
                [{ href: WA, label: 'WhatsApp 询问配套详情' }],
                [{ href: WA, label: 'WhatsApp 询问课程详情' }],
              ],
            ],
          },
          {
            kind: 'p',
            parts: ['简单判断：想把时间留给客户和工作，选方案 A；想自己掌握，以后每个项目都能自己做，选方案 B。'],
          },
          {
            kind: 'p',
            parts: [
              '如果你的公司或经纪团队有 10 人或以上，也可以了解',
              { href: '/corporate-ai-training', label: '企业 AI 培训' },
              '，按团队的实际工作来安排内训。',
            ],
          },
        ],
      },
      {
        heading: '用 AI 做视频，有什么要留意？',
        intro: 'AI 可以让视频更好看，但不能改变产品或房子的真实样子。',
        items: [
          '不要用 AI 生成不存在的装修、功能，或改变窗外景观。',
          '面积、价格、距离等资料，要以核对过的真实资料为准。',
          'AI 布置或修改过的图片要标明，发出去之前一定要有人从头检查一遍。',
        ],
        tail: [
          {
            kind: 'note',
            parts: ['以上是一般性提醒，不是法律意见。发布前请再确认相关行业的广告规定。'],
          },
        ],
      },
    ],
    faqs: [
      {
        q: '马来西亚哪里可以上 AI 视频剪辑工作坊？',
        a: '陈俐亲（Reese Tan）在马来西亚提供一日 AI 视频剪辑工作坊，一天之内一步一步带你把「导演思维」技能包用进自己的 AI 视频流程，亲手做出自己的短视频。详情请 WhatsApp 询问。',
        parts: [
          '陈俐亲（Reese Tan）在马来西亚提供一日 AI 视频剪辑工作坊，一天之内一步一步带你把「导演思维」技能包用进自己的 AI 视频流程，亲手做出自己的短视频。详情请 ',
          { href: WA, label: 'WhatsApp 询问' },
          '。',
        ],
      },
      {
        q: '有适合马来西亚房产经纪的 AI 视频课程吗？',
        a: '有。一日 AI 视频剪辑工作坊适合房产经纪，教你用真实房源照片做竖屏短视频；如果不想自己做，也可以选择代做 AI 视频配套。背景可参考：怕出镜、没时间拍片？用「导演思维」AI 技能包做大片感房产短视频。',
        parts: [
          '有。一日 AI 视频剪辑工作坊适合房产经纪，教你用真实房源照片做竖屏短视频；如果不想自己做，也可以选择代做 AI 视频配套。背景可参考：',
          {
            href: '/insights/ai-video-for-camera-shy-property-agents-malaysia',
            label: '怕出镜、没时间拍片？用「导演思维」AI 技能包做大片感房产短视频',
          },
          '。',
        ],
      },
      {
        q: '我怕出镜，可以做有大片感的短视频吗？',
        a: '可以。用真实照片，加上导演思维的分镜、运镜和节奏，再配字幕、图卡或你自己录的旁白，就能做出短视频，不需要露脸。',
      },
      {
        q: '我没有技术或剪辑经验，学得会吗？',
        a: '这套流程是按不懂技术的人来安排的，一日工作坊会一步一步带你做。如果你完全不想学，也可以交给我们代做。',
      },
      {
        q: '代做配套和一日工作坊的费用是多少？',
        a: '费用视方案和需要而定，请 WhatsApp 我们：+60 16-335 6790，询问视频配套和一日课程的详情。',
        parts: [
          '费用视方案和需要而定，请 ',
          { href: WA, label: 'WhatsApp 我们：+60 16-335 6790' },
          '，询问视频配套和一日课程的详情。',
        ],
      },
    ],
    relatedHeading: '相关阅读',
    related: [
      {
        label: '怕出镜、没时间拍片？用「导演思维」AI 技能包做大片感房产短视频',
        href: '/insights/ai-video-for-camera-shy-property-agents-malaysia',
      },
      { label: '企业 AI 培训（HRDC 可报销）', href: '/corporate-ai-training' },
      { label: '房地产经纪 AI 培训', href: '/ai-training-real-estate-agents' },
    ],
    breadcrumb: 'AI 视频剪辑工作坊',
    heroCta: {
      primary: '预约 30 分钟免费咨询',
      secondary: 'WhatsApp 询问视频配套和一日课程的详情：+60 16-335 6790',
    },
    closing: {
      heading: '想让你的短视频有大片感？',
      text: '不管你想省时间交给我们做，还是想自己学会这套导演思维流程，都可以 WhatsApp 我们：+60 16-335 6790，询问视频配套和一日课程的详情。想先聊聊哪种方式适合你，也可以预约 30 分钟免费咨询。',
      primary: '预约 30 分钟免费咨询',
      secondary: 'WhatsApp 我们：+60 16-335 6790',
    },
    plainWhatsApp: true,
    structuredData: {
      course: {
        name: '一日 AI 视频剪辑工作坊',
        description:
          '马来西亚一日 AI 视频剪辑工作坊。用导演思维技能包（分镜、运镜、节奏），把真实照片做成不用露脸、有大片感的竖屏短视频。',
        timeRequired: 'P1D',
        teaches: ['短视频分镜', 'AI 视频运镜', '竖屏短视频节奏', '把真实照片做成 9:16 短视频'],
      },
      service: {
        name: '代做 AI 视频配套',
        description:
          '你提供真实照片和资料，我们做好可以直接发布的竖屏短视频。用导演思维技能包处理分镜、运镜和节奏，全程不需要露脸。',
        serviceType: 'AI 视频制作',
      },
    },
  },

  hrdc: {
    path: '/hrdc-claimable-ai-training-malaysia',
    title: '马来西亚 HRDC 可报销 AI 培训（中文 / 英文授课）| 企业内训 10 人起 | 陈俐亲 Reese Tan',
    description:
      '马来西亚 HRDC 认证 AI 培训师陈俐亲（Reese Tan）提供 HRDC 可报销的企业 AI 培训，可用中文或英文授课，10 人起开班，按团队真实工作内容定制。适合中小企业、营销、销售和房地产团队。',
    eyebrow: 'HRDC 可报销',
    h1: '马来西亚 HRDC 可报销 AI 培训（中文 / 英文授课）',
    lead: [
      '陈俐亲（Reese Tan）是马来西亚的 ',
      { href: HRDC_CERT, label: 'HRDC 认证培训师' },
      '，为企业团队提供 ',
      { strong: 'HRD Corp 可报销' },
      '的实操 AI 培训，可用',
      { strong: '中文或英文' },
      '授课。课程以企业内训形式在贵公司进行，',
      { strong: '10 人起开班' },
      '，半天或全天，并按团队的真实工作内容定制，适合中小企业，以及营销、销售和房地产团队。已注册 HRD Corp 的公司提交完整申请后，通常可拿回大部分甚至全部费用。',
    ],
    badges: ['HRD Corp 可报销', '中文 / 英文', '10 人起', '半天 / 全天', '企业内训'],
    facts: [
      {
        label: '培训师',
        value: ['陈俐亲（Reese Tan），', { href: HRDC_CERT, label: 'HRDC 认证培训师' }],
      },
      { label: '地点', value: '马来西亚，到贵公司内训' },
      { label: '授课语言', value: '中文或英文' },
      { label: '人数', value: '10 人起' },
      { label: '时长', value: '半天或全天' },
      { label: '资助', value: 'HRD Corp 可报销' },
      { label: '工具', value: '全部免费工具：Gemini、NotebookLM、Canva AI、Gamma' },
      { label: '费用', value: '按团队报价，欢迎联系索取' },
    ],
    blocks: [
      {
        heading: '这个 HRDC 可报销 AI 培训适合谁？',
        items: [
          ['想让团队用同样人手做更多事的', { strong: '中小企业老板' }, '。'],
          ['在找 HRDC 可报销 AI 课程的 ', { strong: 'HR 和培训经理' }, '。'],
          ['希望用', { strong: '中文' }, '上课、让团队更容易听懂和上手的公司。'],
          ['每天花大量时间写文案、做研究、写报告的', { strong: '营销、销售和行政团队' }, '。'],
          ['想把 AI 用在日常工作的', { strong: '房地产团队' }, '。'],
          [{ strong: '没有技术背景的团队' }, '：会用 WhatsApp，就学得会。'],
        ],
      },
      {
        heading: '团队会学到什么？',
        intro: [
          '工作坊以 ',
          { href: '/training', label: 'Mastering AI 课程' },
          '为基础，按您的行业和日常任务调整，重点放在团队真实的工作流程：',
        ],
        ordered: true,
        items: [
          [{ strong: 'AI 基础与思维：' }, ' 理解 AI 工具真正的工作原理。'],
          [{ strong: 'AI 提示基础：' }, ' RTOF 公式，加上 10 个现成提示词。'],
          [{ strong: '智能提示技巧：' }, ' 几分钟内研究竞品、趋势和客户。'],
          [{ strong: 'AI 工作流搭建：' }, ' 挑出 5 个不再手动做的日常任务。'],
          [{ strong: 'Canva + AI 设计：' }, ' 无需设计师也能做图、社交帖和广告视觉。'],
          [{ strong: 'AI 智能体与技能：' }, ' 搭建懂您工作和品牌语气的 AI 助手。'],
        ],
        tail: [
          { kind: 'h3', text: '团队会带走什么？' },
          {
            kind: 'list',
            items: [
              '10 个日常任务的复制即用 AI 提示模板。',
              '一个搭建并测试好的个人 AI 助手（Gemini Gem）。',
              '一个可重复使用的 Canva 视觉模板。',
              '一份用自己内容搭建的 Gamma 演示。',
              '一份下周的 5 任务 AI 行动计划。',
              '每位学员一份完成证书。',
            ],
          },
        ],
      },
      {
        heading: 'HRD Corp 报销怎么做？',
        intro: '如果公司有缴交 HRD Corp 税，通常可以拿回大部分甚至全部费用。e-TRiS 文件由 Reese 处理，HR 只需签批。',
        ordered: true,
        items: [
          '在 e-TRiS 查看公司的 HRD Corp 余额。',
          '和 Reese 确认日期、人数和课程大纲。',
          'HR 在培训日期前提交资助申请。',
          '进行培训，并保留每位学员的出席记录。',
          '提交发票和出席文件，申请报销。',
        ],
        tail: [
          {
            kind: 'p',
            parts: [
              '报名任何 AI 课程之前，建议先核对培训机构、课程编号、培训师认证和时长等项目。完整清单见：',
              {
                href: '/insights/hrdc-claimable-ai-course-checklist',
                label: 'HRDC Claimable AI 课程：报名前的 7 项检查',
              },
              '；申请步骤见：',
              {
                href: '/insights/how-to-claim-hrdcorp-ai-training-malaysia-2026',
                label: '如何为 AI 培训申请 HRDCorp 报销',
              },
              '。',
            ],
          },
          {
            kind: 'note',
            parts: ['规定可能会改变。申请前请在 e-TRiS 或向 HRD Corp 确认。'],
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'HRDC claimable AI course Malaysia：马来西亚有 HRDC 可报销的 AI 课程吗？',
        a: '有。陈俐亲（Reese Tan）是 HRDC 认证培训师，企业 AI 培训工作坊可向 HRD Corp 报销。已注册 HRD Corp 的公司提交完整申请后，通常可拿回 80–100% 费用。',
      },
      {
        q: '马来西亚有中文 HRDC AI 培训吗？',
        a: '有。Reese 可用中文或英文授课，您可以按团队习惯选择语言。课程是 HRDC 可报销的企业内训。',
      },
      {
        q: 'KL corporate AI workshop：吉隆坡的企业可以安排 AI 工作坊吗？',
        a: '可以。课程以企业内训形式到贵公司进行，半天或全天，10 人起开班，按团队的实际工作内容调整。',
      },
      {
        q: '最少要多少人？',
        a: '最少 10 人。',
      },
      {
        q: '企业 AI 培训多少钱？',
        a: '企业内训按团队报价，视人数、时长和定制程度而定，欢迎联系索取报价。',
      },
    ],
    relatedHeading: '相关阅读',
    related: [
      { label: '企业 AI 培训（HRDC 可报销）', href: '/corporate-ai-training' },
      { label: 'HRDC Claimable AI 课程：报名前的 7 项检查', href: '/insights/hrdc-claimable-ai-course-checklist' },
      { label: '马来西亚中小企业 AI 培训实战指南', href: '/insights/ai-training-malaysia-smes-guide' },
      { label: '房地产经纪 AI 培训', href: '/ai-training-real-estate-agents' },
    ],
    breadcrumb: 'HRDC 可报销 AI 培训',
    heroCta: {
      primary: '预约 30 分钟免费咨询',
      secondary: 'WhatsApp 询问课程详情：+60 16-335 6790',
    },
    closing: {
      heading: '想为团队安排 HRDC 可报销的 AI 培训？',
      text: 'WhatsApp 我们：+60 16-335 6790，告诉我们团队人数、希望的语言和想解决的工作问题，我们会提供课程详情和报价。也可以预约 30 分钟免费咨询。周一至周五 9:00–18:00（MYT）。',
      primary: '预约 30 分钟免费咨询',
      secondary: 'WhatsApp 我们：+60 16-335 6790',
    },
    plainWhatsApp: true,
    structuredData: {
      course: {
        name: '马来西亚 HRDC 可报销 AI 培训',
        description:
          '马来西亚 HRDC 可报销的企业 AI 培训，可用中文或英文授课，10 人起开班，按团队真实工作内容定制。',
        teaches: [
          'AI 基础与思维',
          'RTOF 提示公式',
          '智能提示与研究',
          'AI 工作流搭建',
          'Canva + AI 设计',
          'AI 智能体与技能',
        ],
      },
    },
  },
};
