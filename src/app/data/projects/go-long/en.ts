// go-long - EN content
// Matches the rebuilt page structure exactly (Hero → Meta → Brief → Process →
// Philosophy → Discovery → Identity → Color System → Logo Animation → Applications → Campaign → Outcome)

import type { GoLongContent } from '../types';

const en: GoLongContent = {
  // Hero
  heroEyebrow: 'Premium Outdoor Brand · 2024',
  heroTagline: "Beyond every horizon - a premium Israeli outdoor brand built on Mount Hermon's raw winter terrain.",
  tags: ['Brand Identity', 'Outdoor', 'Premium', 'Visual System'],

  // Meta row
  meta: [
    { label: 'Role', value: 'Brand Identity · Art Direction · Visual System' },
    { label: 'Year', value: '2024' },
    { label: 'Industry', value: 'Premium Outdoor · Apparel' },
    { label: 'Status', value: 'In Production' },
  ],

  // The Brief
  briefLabel: 'The Brief',
  briefTitle: 'Build the first truly Israeli premium outdoor brand.',
  briefBody1: "Every serious hiker in Israel wears gear built for the Alps, the Appalachians, or the Rockies. None of it was designed for Mount Hermon's volcanic terrain, the Negev's crackling dryness, or the Golan's exposed ridgelines. There was a gap - and it had a visual dimension too.",
  briefBody2: 'The brief was to create GO.LONG from the ground up: a complete brand identity for a premium Israeli outdoor label - one that could stand next to The North Face on a shelf and feel just as authoritative, but rooted in a landscape those brands have never seen.',
  briefDeliverablesLabel: 'Key Deliverables',
  briefDeliverables: [
    'Complete brand identity system',
    'Logo mark and wordmark variations',
    'Color system from Israeli terrain',
    'Campaign photography direction',
    'Full product applications range',
  ],

  // The Process
  processLabel: 'The Process',
  processSteps: [
    {
      num: '01',
      title: 'Terrain Research',
      body: 'Studying the visual language of four distinct Israeli landscapes to build a color and texture vocabulary rooted in real geography.',
    },
    {
      num: '02',
      title: 'Mark Development',
      body: 'Exploring logo directions that merged tactical precision with a sense of horizon - Israeli terrain, not generic outdoors cliches.',
    },
    {
      num: '03',
      title: 'System Build',
      body: 'Expanding the mark into a full brand system: wordmark, color palette, product applications, and campaign photography direction.',
    },
  ],

  // Philosophy
  philosophyLabel: 'Philosophy',
  philosophyTitle: 'Built to go far.',
  philosophyPillars: [
    { num: '01', title: 'Tactical', body: 'Gear engineered for real terrain. Every product earns its weight, every layer has a job.' },
    { num: '02', title: 'Technical', body: 'Materials, construction and details borrowed from professional outdoor equipment, refined for daily use.' },
    { num: '03', title: 'Futuristic', body: 'A design language pulled from interfaces and instruments - precise, modular, made to be read at speed.' },
  ],

  // Discovery
  discoveryLabel: 'Discovery',
  discoveryTagline: 'Global brands own the gear. No one owned the terrain.',
  discoveryMarketPositioningLabel: 'Market Positioning',
  discoveryGapLabel: 'The gap we filled',
  discoveryStats: [
    { stat: '4', label: 'Distinct Israeli terrains that shaped every visual and color decision' },
    { stat: '0', label: 'Premium outdoor brands with a genuine local Israeli design identity' },
    { stat: '3', label: 'Core brand pillars defined before a single logo sketch: Tactical, Local, Futuristic' },
    { stat: '1', label: 'Simple truth driving everything: great gear deserves a great mark' },
  ],

  // Identity (Logo Loop)
  identityLabel: 'Identity',
  identityTitle: 'Logo System',
  identityBody: 'A modular pixel-typographic logotype designed for motion-first contexts, paired with a custom mark inspired by mountain peaks.',

  // Color System
  colorLabel: 'Color System',
  colorTitle1: 'The palette came from',
  colorTitleAccent: 'where the gear is used.',
  colorBody: "Photographs of Israel's most demanding terrains were reduced to mosaics - then sampled for their dominant tones. Each region produced a sub-palette. Each product line was matched to the landscape it was built for.",
  colorMethodLabel: 'The Method',
  colorStep1Label: 'Step 01',
  colorStep1Title: 'Capture',
  colorStep1Body: 'Real photographs of Israeli terrain',
  colorStep2Label: 'Step 02',
  colorStep2Title: 'Mosaic',
  colorStep2Body: 'Reduced to blocks of average color',
  colorStep3Label: 'Step 03',
  colorStep3Title: 'Sample',
  colorStep3Body: 'Dominant tones become the brand',
  colorLandscapesNote: 'Four landscapes · Four palettes · One system',
  colorSourceLabel: 'Source',
  colorMosaicLabel: 'Mosaic',
  colorPowersLabel: 'Powers',
  colorClosingPart1: "A jacket isn't just blue. It's",
  colorClosingHermonBlue: 'Hermon blue.',
  colorClosingPart2: "A boot isn't just brown. It's",
  colorClosingRamonBrown: 'Ramon brown.',
  landscapes: [
    { key: 'hermon', name: 'Mount Hermon', region: 'Northern Israel', elevation: '2,236 m', product: 'Snow gear · Cold-weather apparel' },
    { key: 'golan', name: 'Golan Heights', region: 'Northern Israel', elevation: '1,200 m', product: 'Trail wear · Hiking systems' },
    { key: 'ramon', name: 'Ramon Crater', region: 'Negev Desert', elevation: '500 m', product: 'Desert gear · Sun systems' },
    { key: 'deadsea', name: 'Dead Sea', region: 'Judean Desert', elevation: '-430 m', product: 'Coastal gear · Salt-resistant' },
  ],

  // Applications
  applicationsLabel: 'Applications',
  applicationsTitle: 'Product System',
  applicationsBody: 'The visual language extends across apparel, accessories and gear - each piece carrying the same tactical-pixel DNA. Click any image to view in detail.',

  // Campaign
  campaignLabel: 'Campaign',
  campaignTitle: 'Beyond Every Horizon',
  campaignBody: "A visual narrative built around Mount Hermon - Israel's highest peak - translated into a glitch-cinematic campaign that feels broadcast from the edge.",

  // Outcome
  outcomeLabel: 'Outcome',
  outcomeTitle: 'Outcome',
  outcomeBody: 'A complete brand identity system that positions GO.LONG as a category-defining outdoor brand - built for makers, climbers and those who go beyond every horizon.',
};

export default en;
