import type { BraindContent } from '../types';

const en: BraindContent = {
  // ── Hero ──────────────────────────────────────────────────
  heroEyebrow: 'AI Brand Management Platform',
  heroTagline: 'The operating system for brands that run at speed - dashboards, campaigns, and assets, powered by AI.',
  tags: ['AI / SaaS', 'UX/UI', 'Product Design', 'Brand Identity'],

  // ── Meta row ──────────────────────────────────────────────
  meta: [
    { label: 'Role',     value: 'Product Design · UX/UI · Brand' },
    { label: 'Year',     value: '2025' },
    { label: 'Industry', value: 'AI SaaS · Marketing Tech' },
    { label: 'Status',   value: 'In Production' },
  ],

  // ── The Brief ─────────────────────────────────────────────
  briefLabel: 'The Brief',
  briefTitle: 'Build a brand brain. Not just a generator.',
  briefBody1:
    'Business owners today are expected to produce high-quality branded content non-stop - often without a designer, without brand guidelines, and without time. The result is inconsistency, frustration, and content that does not look or feel like the brand.',
  briefBody2:
    'The brief was to design BRAIND from zero: an AI engine that learns a brand\'s identity through a smart onboarding wizard, then generates on-brand assets, social content, and full marketing campaigns on demand.',
  briefDeliverablesLabel: 'Key Deliverables',
  briefDeliverables: [
    'AI-powered brand onboarding wizard',
    'On-brand content and campaign generator',
    'Design Lab for custom brand assets',
    'Full product identity system',
    'Live prototype - end-to-end flow',
  ],

  // ── Process ───────────────────────────────────────────────
  processLabel: 'The Process',
  processSteps: [
    {
      num: '01',
      title: 'Research & Discovery',
      body: 'Surveying 18 business owners to map the real chaos of brand content creation without a designer or a system to rely on.',
    },
    {
      num: '02',
      title: 'Wireframe & Flow',
      body: 'Mapping the end-to-end user journey - from brand onboarding wizard through campaign creation to final asset launch.',
    },
    {
      num: '03',
      title: 'Visual System',
      body: 'Building a design language that felt AI-native without losing warmth. Purple as intelligence, motion as responsiveness, clarity as the north star.',
    },
  ],

  // ── Research ──────────────────────────────────────────────
  researchLabel: 'Research',
  researchTagline: 'Before a single screen was designed, the users spoke first.',
  researchStats: [
    { stat: '64.7%', label: 'Spend hours on a single brand asset' },
    { stat: '47%',   label: 'Rank brand appearance as "very important" - yet most cannot act on it' },
    { stat: '36%',   label: 'Handle all their content with zero design support' },
    { stat: '18',    label: 'Business owners surveyed to shape every core feature' },
  ],

  // ── Design & Build ────────────────────────────────────────
  dabLabel: 'Design & Build',
  dabTitle: 'Every screen earns its',
  dabTitleAccent: 'place.',
  dabBody:
    'From dashboard to live campaign in minutes. The flow is designed so a brand manager with no design skills can produce on-brand content - and understand exactly where they are in the process at every step.',

  dabScreens: [
    {
      num: 'Screen 01',
      label: 'Dashboard',
      title: 'The command center.',
      body: 'Revenue, clicks, referrals, performance by channel - all in one view. Dashboard is always the landing page because the brand manager\'s first question is always the same: how are things doing?',
      footnote: 'Revenue $24.86K · Clicks 7,853 · Google / TikTok / Meta breakdown',
    },
    {
      num: 'Screen 07',
      label: 'Design Lab',
      title: 'Perfect the detail.',
      body: 'Design Lab Mode is a focused, distraction-free editor. Dark canvas, isolated asset, minimal toolbar. Crop, rotate, erase, adjust - and done. It\'s the power of a design tool without the complexity of one.',
      footnote: 'Done · Create New · Crop · AI Magic · Rotate · Erase · Trim · Settings',
    },
    {
      num: 'Screen 04',
      label: 'The Brief',
      title: 'A brief that speaks AI.',
      body: 'The brief isn\'t a free-text field - it\'s a structured conversation. What are you promoting? Where will it run? Subtitles? Logo? Tone? Each answer is a constraint that tightens the generation.',
      footnote: 'Instagram Stories · WhatsApp · Facebook · In-Store Screen · Website',
    },
  ],

  dabScreen0203Label: 'Screen 02 - 03',
  dabScreen0203Title: 'Pick your output, not your tools.',
  dabScreen0203Body:
    'Asset type first (Brand, Social Media, Video, Website), then format. The user makes content decisions, not technical ones. Choosing "Weekend Sale Promo" sets the creative direction - the system handles the rest.',

  dabScreen0506Label1: 'Screen 05 - Generative Prompt',
  dabScreen0506Prompt: 'The brief becomes a prompt. Users can read it, adjust it, or leave it as-is - but the AI already did the heavy lifting. No prompt engineering required.',
  dabScreen0506Label2: 'Screen 06 - Asset Review',
  dabScreen0506Review: 'Three generated video options, all at 1080×1920. Pick one, edit details, or regenerate. The choice is fast because the output is already on-brand.',

  dabScreen0809Label1: 'Screen 08 - New Campaign',
  dabScreen0809Title1: 'The brief auto-fills the launch.',
  dabScreen0809Body1: 'Because the brief captured message, platform, duration and format - the campaign form comes pre-filled. "20% off dog food" · Instagram / Facebook / WhatsApp · May 8-11 · 9:16.',
  dabScreen0809Label2: 'Screen 09 - Campaign Manager',
  dabScreen0809Title2: 'Brief to live. Done.',
  dabScreen0809Body2: '"Weekend Dog Food Sale" is live. Status: Active. The whole product builds toward this moment - an on-brand campaign running without a designer, a brief, or a prompt in the user\'s head.',

  // ── The Product ───────────────────────────────────────────
  productLabel: 'The Product',
  productTitle: 'Where brands actually',
  productTitleAccent: 'operate.',
  productBody:
    'Brand teams juggle dozens of tools - Figma for assets, Notion for guidelines, ad platforms for campaigns, spreadsheets for everything else. BRAIND collapses that stack into a single workspace, with AI doing the heavy lifting.',
  dashboardCaption: 'Main dashboard · Single view of revenue, clicks, referrals and live campaign health',

  // ── Design Principles ─────────────────────────────────────
  principlesLabel: 'Design Principles',
  principlesTitle: 'Designed for teams that',
  principlesTitleAccent: 'ship',
  principlesTitleSuffix: '- not browse.',
  principles: [
    {
      num: '01',
      title: 'Density without noise',
      body: 'Brand metrics, campaign performance, and asset libraries share one canvas - organized by a strict visual hierarchy so nothing competes for the eye.',
    },
    {
      num: '02',
      title: 'AI that respects context',
      body: 'The Generator never produces an asset that breaks the brand profile. Color, type, voice and tone are pre-loaded constraints, not afterthoughts.',
    },
    {
      num: '03',
      title: 'One mental model',
      body: 'Dashboard \u2192 Brand Profile \u2192 Generator \u2192 Campaigns \u2192 Analytics. The flow mirrors how marketing teams actually think, not how products usually get organized.',
    },
    {
      num: '04',
      title: 'Fast paths, not full menus',
      body: 'Primary actions ("New Campaign", "Create Asset") live at eye level. Settings, integrations and admin sit deep in the nav - powerful but never in the way.',
    },
  ],

  // ── In The Wild ────────────────────────────────────────────
  wildLabel: 'In the wild',
  wildTitle: 'Real teams, real screens, every day.',
  wildCaption1: 'Select Asset · choosing a generation flow',
  wildCaption2: 'Generative Prompt · briefing the AI in plain language',
  wildCaption3: 'Asset Review · approving AI-generated campaign videos before launch',

  // ── The Identity ───────────────────────────────────────────
  identityLabel: 'The Identity',
  identityTitle: 'A mark with a',
  identityTitleAccent: 'spark',
  identityTitleSuffix: 'inside.',
  identityBody1: 'The B is built from four geometric forms - two squares, two circles - meeting at the center.',
  identityBody2Plain: 'What looks like a sparkle is actually',
  identityBody2Bold: 'negative space',
  identityBody2Suffix: '. A mark that suggests intelligence without illustrating it.',

  // ── Live Prototype ────────────────────────────────────────
  protoLabel: 'Live Prototype',
  protoBadge: 'Interactive',
  protoTitle: 'Try the',
  protoTitleAccent: 'real thing.',
  protoBody:
    'The working prototype below is the same Figma file the engineering team builds against. Click through campaigns, navigate the dashboard, and feel the system.',
  protoChromeLabel: 'braind.app - Live Prototype',
  protoOpenInFigma: 'Open in Figma',
  protoHint: 'Prototype loads inside Figma. For best performance, click "Open in Figma" to view fullscreen.',

  // ── Outcome ───────────────────────────────────────────────
  outcomeLabel: 'Outcome',
  outcomeTitle: 'A product that performs as fast as the brand that ships it.',
  outcomeBody:
    'BRAIND ships with a complete UX system - dashboard, generator, campaigns, analytics, mobile companion - built around a single brand identity. Designed from first principles, prototyped end-to-end, ready for engineering.',
};

export default en;
