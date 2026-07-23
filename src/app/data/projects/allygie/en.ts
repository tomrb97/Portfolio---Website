import type { AllygieContent } from '../types';

const en: AllygieContent = {
  heroEyebrow: 'Mobile App · Allergy Safety',
  heroTagline: 'A safety companion for people with food allergies - scan, check, eat.',
  heroTaglineAccent: 'Without the anxiety.',
  tags: ['UX/UI', 'Mobile App', 'Product Design', 'Health Tech'],

  brandFilmLabel: 'Brand Film',
  brandFilmTitle: 'A first look at',
  brandFilmTitleAccent: 'Allygie.',
  brandFilmBody: 'A short film introducing the brand - device atmospherics, the visual system, and the tone the product carries into every screen.',

  meta: [
    { label: 'Role',     value: 'Product Design · UX/UI' },
    { label: 'Year',     value: '2025' },
    { label: 'Industry', value: 'Health Tech · Consumer App' },
    { label: 'Platform', value: 'iOS · Android' },
  ],

  briefLabel: 'The Brief',
  briefTitle: 'Design for the moment that actually matters.',
  briefBody1: 'Over 32 million Americans live with food allergies. Yet most have no reliable way to navigate daily life - eating out, reading labels, understanding their own triggers. Existing solutions felt clinical, passive, and disconnected from real moments of risk.',
  briefBody2: 'The brief was to design Allygie from scratch: a mobile health companion that empowers allergy sufferers with real-time scanning, proactive alerts, and a clear picture of what is safe - before the moment of danger arrives.',
  briefDeliverablesLabel: 'Key Deliverables',
  briefDeliverables: [
    'Allergy profile and onboarding flow',
    'Real-time ingredient and product scanner',
    'Personalized safe/unsafe rating system',
    'Restaurant and store discovery',
    'Emergency SOS one-tap alert',
    'Full mobile UI design system',
  ],

  processLabel: 'The Process',
  processSteps: [
    { num: '01', title: 'Research & Empathy', body: 'Surveying allergy sufferers to understand the daily anxiety of exposure - and the real gaps that existing solutions left open.' },
    { num: '02', title: 'Wireframe & Flow', body: 'Designing the core interaction: scan, cross-check, alert. Every screen had to answer the one question that mattered faster than the last.' },
    { num: '03', title: 'Visual System', body: 'A high-contrast, calming interface where red meant danger and green meant safe. No decorative noise. Every element earned its place.' },
  ],

  researchLabel: 'Research',
  researchTagline: 'The fear is real. The tools to manage it are not.',
  researchStats: [
    { stat: '43.8%', label: 'Strongly disagree that they feel safe from allergen exposure' },
    { stat: '60%',   label: 'Report zero allergic reactions in the last year - yet live in daily anxiety' },
    { stat: '41%',   label: 'Never check ingredients in food or medication' },
    { stat: '25%',   label: 'Strongly disagree they know enough about their own allergies' },
  ],

  principlesLabel: 'Design Principles',
  principlesTitle: 'A medical product that doesn\'t feel',
  principlesTitleAccent: 'medical.',
  principles: [
    { num: '01', title: 'Neutral by default, semantic when needed', body: 'The interface is mono - black, white, neutral grey - so the only color the eye lands on is the answer. Red means stop. Green means safe. Nothing competes with the verdict.' },
    { num: '02', title: 'One thumb, full control', body: 'Every primary action - Scan, SOS, Filter, Save - sits in the bottom third of the screen, reachable in motion. No surprise modals. No buried menus.' },
    { num: '03', title: 'Calm in a crisis', body: 'The SOS button is one tap, always visible, always the same place. The NOT GOOD verdict screen is direct, not dramatic - it tells the user exactly what to avoid and what it does.' },
    { num: '04', title: 'Trust through transparency', body: 'Every result shows its sources - which ingredient, which allergen group, which risk profile. No black-box verdicts. The user can always understand the why behind the answer.' },
  ],

  dabLabel: 'Design & Build',
  dabTitle: 'An interface that works',
  dabTitleAccent: 'under pressure.',
  dabBody: 'Every screen was designed for a user who cannot afford ambiguity. Colors are not decorative - they are the answer. Green means go. Red means stop. The moment of truth is full-screen, immediate, and impossible to misread.',
  dabScreens: [],

  screen0102Label1: 'Screen 01 - Home',
  screen0102Title: 'Your safe space. Always on you.',
  screen0102Body1: 'The home screen greets you by name, shows recent scans color-coded by outcome, and surfaces safe restaurants nearby. The SOS button is always one tap away - always visible.',
  screen0102Label2: 'Screen 02 - Scan',
  screen0102Body2: 'Point the camera at a barcode. Allygie reads it against your allergy profile in real time. No typing required - scan, upload, or search by web.',

  screen0304Label: 'Screen 03 - 04',
  screen0304Title: 'Full screen. No ambiguity.',
  screen0304Body: 'The result takes over the entire screen. Red with "NOT GOOD!" means danger - dairy, gluten, or whatever your profile flags. Green with "GREAT!" means safe to eat. There is no gray area. You should not need to read carefully when you are in a rush at a supermarket.',

  screen05Label: 'Screen 05 - Explore',
  screen05Title: 'Safe everywhere you go.',
  screen05Body: 'Allygie filters restaurants, stores, and products by your allergy profile. Every result shown is cleared for your specific sensitivities - gluten free, lactose free, and within budget. Only places where you can eat freely make the list.',

  screen06Label: 'Screen 06 - SOS',
  screen06Title: 'When seconds count.',
  screen06Body: 'The SOS screen is the feature no one wants to use - but everyone needs to know exists. One tap triggers the emergency overlay: your contact is alerted, an ambulance is dispatched, and a countdown starts. Confirm or cancel before the timer runs out.',
  screen06Quote: 'Stay calm Tom, help will arrive within approximately 5 minutes.',

  productLabel: 'The Product',
  productTitle: 'Every meal asks the',
  productTitleAccent: 'same question.',
  productBody: 'For 32 million Americans with food allergies, eating out is a calculation. Allygie collapses that calculation into one motion: point, scan, know. The app reads a label, cross-checks the user\'s allergy profile, and answers the only question that matters -',
  productBodyStrong: 'is this safe?',
  productCaption: 'Restaurants in your area · Medications tracker · Two of the four core flows',

  verdictLabel: 'The Verdict Screen',
  verdictTitle: 'Two screens. One message. No ambiguity.',
  verdictBody: 'When a user scans a product, the app commits to a single answer. Full-screen red for "NOT GOOD" with the offending ingredient called out and explained. Full-screen green for safe. The brand stays mono so the verdict is unmistakable.',
  verdictCaption: 'Verdict + Home · Red is reserved for one thing only - a warning',

  protoLabel: 'Live Prototype',
  protoBadge: 'Interactive',
  protoTitle: 'Tap through the',
  protoTitleAccent: 'real flow.',
  protoBody: 'The working prototype below mirrors what\'s about to ship - scan, scroll, search, save. Touch it like a real app.',
  protoChromeLabel: 'allygie.app - Live Prototype',
  protoOpenInFigma: 'Open in Figma',
  protoHint: 'Prototype loads inside Figma. Click "Open in Figma" for fullscreen.',

  outcomeLabel: 'Outcome',
  outcomeTitle: 'Less anxiety per meal. More signal, less interface.',
  outcomeBody: 'Allygie ships with a complete mobile UX system - Home, Scanner, Restaurants, Medications, SOS - built around a single design principle:',
  outcomeBodyStrong: 'the answer is the product',
};

export default en;
