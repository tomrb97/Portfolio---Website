// ============================================================
// Shared TypeScript interfaces for project content data files
// Each project has its own /en.ts and /he.ts file
// ============================================================

export interface MetaItem {
  label: string;
  value: string;
}

export interface ProcessStep {
  num: string;
  title: string;
  body: string;
}

export interface ResearchStat {
  stat: string;
  label: string;
}

export interface ScreenCard {
  num: string;
  label: string;
  title: string;
  body: string;
  footnote?: string;
}

export interface DesignPrinciple {
  num: string;
  title: string;
  body: string;
}

export interface BraindContent {
  // Hero
  heroEyebrow: string;
  heroTagline: string;
  tags: string[];

  // Meta row
  meta: MetaItem[];

  // The Brief
  briefLabel: string;
  briefTitle: string;
  briefBody1: string;
  briefBody2: string;
  briefDeliverablesLabel: string;
  briefDeliverables: string[];

  // Process
  processLabel: string;
  processSteps: ProcessStep[];

  // Research
  researchLabel: string;
  researchTagline: string;
  researchStats: ResearchStat[];

  // Design & Build
  dabLabel: string;
  dabTitle: string;
  dabTitleAccent: string;
  dabBody: string;
  dabScreens: ScreenCard[];
  dabScreen0203Label: string;
  dabScreen0203Title: string;
  dabScreen0203Body: string;
  dabScreen0506Label1: string;
  dabScreen0506Prompt: string;
  dabScreen0506Label2: string;
  dabScreen0506Review: string;
  dabScreen0809Label1: string;
  dabScreen0809Title1: string;
  dabScreen0809Body1: string;
  dabScreen0809Label2: string;
  dabScreen0809Title2: string;
  dabScreen0809Body2: string;

  // The Product
  productLabel: string;
  productTitle: string;
  productTitleAccent: string;
  productBody: string;
  dashboardCaption: string;

  // Design Principles
  principlesLabel: string;
  principlesTitle: string;
  principlesTitleAccent: string;
  principlesTitleSuffix: string;
  principles: { num: string; title: string; body: string }[];

  // In The Wild
  wildLabel: string;
  wildTitle: string;
  wildCaption1: string;
  wildCaption2: string;
  wildCaption3: string;

  // The Identity
  identityLabel: string;
  identityTitle: string;
  identityTitleAccent: string;
  identityTitleSuffix: string;
  identityBody1: string;
  identityBody2Plain: string;
  identityBody2Bold: string;
  identityBody2Suffix: string;

  // Live Prototype
  protoLabel: string;
  protoBadge: string;
  protoTitle: string;
  protoTitleAccent: string;
  protoBody: string;
  protoChromeLabel: string;
  protoOpenInFigma: string;
  protoHint: string;

  // Outcome
  outcomeLabel: string;
  outcomeTitle: string;
  outcomeBody: string;
}

export interface AllygieContent {
  // Hero
  heroEyebrow: string;
  heroTagline: string;
  heroTaglineAccent: string;
  tags: string[];

  // Brand Film
  brandFilmLabel: string;
  brandFilmTitle: string;
  brandFilmTitleAccent: string;
  brandFilmBody: string;

  // Meta
  meta: MetaItem[];

  // Brief
  briefLabel: string;
  briefTitle: string;
  briefBody1: string;
  briefBody2: string;
  briefDeliverablesLabel: string;
  briefDeliverables: string[];

  // Process
  processLabel: string;
  processSteps: ProcessStep[];

  // Research
  researchLabel: string;
  researchTagline: string;
  researchStats: ResearchStat[];

  // Design Principles
  principlesLabel: string;
  principlesTitle: string;
  principlesTitleAccent: string;
  principles: DesignPrinciple[];

  // Design & Build
  dabLabel: string;
  dabTitle: string;
  dabTitleAccent: string;
  dabBody: string;
  dabScreens: ScreenCard[];
  screen0102Label1: string;
  screen0102Title: string;
  screen0102Body1: string;
  screen0102Label2: string;
  screen0102Body2: string;
  screen0304Label: string;
  screen0304Title: string;
  screen0304Body: string;
  screen05Label: string;
  screen05Title: string;
  screen05Body: string;
  screen06Label: string;
  screen06Title: string;
  screen06Body: string;
  screen06Quote: string;

  // The Product
  productLabel: string;
  productTitle: string;
  productTitleAccent: string;
  productBody: string;
  productBodyStrong: string;
  productCaption: string;
  verdictLabel: string;
  verdictTitle: string;
  verdictBody: string;
  verdictCaption: string;

  // Live Prototype
  protoLabel: string;
  protoBadge: string;
  protoTitle: string;
  protoTitleAccent: string;
  protoBody: string;
  protoChromeLabel: string;
  protoOpenInFigma: string;
  protoHint: string;

  // Outcome
  outcomeLabel: string;
  outcomeTitle: string;
  outcomeBody: string;
  outcomeBodyStrong: string;
}

export interface GoLongContent {
  // Hero
  heroEyebrow: string;
  heroTagline: string;
  tags: string[];

  // Meta row
  meta: MetaItem[];

  // The Brief
  briefLabel: string;
  briefTitle: string;
  briefBody1: string;
  briefBody2: string;
  briefDeliverablesLabel: string;
  briefDeliverables: string[];

  // The Process
  processLabel: string;
  processSteps: ProcessStep[];

  // Philosophy (dark statement section)
  philosophyLabel: string;
  philosophyTitle: string;
  philosophyPillars: { num: string; title: string; body: string }[];

  // Discovery
  discoveryLabel: string;
  discoveryTagline: string;
  discoveryMarketPositioningLabel: string;
  discoveryGapLabel: string;
  discoveryStats: ResearchStat[];

  // Logo Loop intro (Identity)
  identityLabel: string;
  identityTitle: string;
  identityBody: string;

  // Color System
  colorLabel: string;
  colorTitle1: string;
  colorTitleAccent: string;
  colorBody: string;
  colorMethodLabel: string;
  colorStep1Label: string;
  colorStep1Title: string;
  colorStep1Body: string;
  colorStep2Label: string;
  colorStep2Title: string;
  colorStep2Body: string;
  colorStep3Label: string;
  colorStep3Title: string;
  colorStep3Body: string;
  colorLandscapesNote: string;
  colorSourceLabel: string;
  colorMosaicLabel: string;
  colorPowersLabel: string;
  colorClosingPart1: string;
  colorClosingHermonBlue: string;
  colorClosingPart2: string;
  colorClosingRamonBrown: string;
  landscapes: {
    key: string;
    name: string;
    region: string;
    elevation: string;
    product: string;
  }[];

  // Applications
  applicationsLabel: string;
  applicationsTitle: string;
  applicationsBody: string;

  // Campaign
  campaignLabel: string;
  campaignTitle: string;
  campaignBody: string;

  // Outcome
  outcomeLabel: string;
  outcomeTitle: string;
  outcomeBody: string;
}

export interface LookinContent {
  heroEyebrow: string;
  heroTagline: string;
  tags: string[];
  overviewTitle: string;
  overviewBody: string;
  roleLabel: string;
  roleValue: string;
  yearLabel: string;
  yearValue: string;
  industryLabel: string;
  industryValue: string;
  briefLabel: string;
  briefTitle: string;
  briefBody1: string;
  briefBody2: string;
  deliverablesLabel: string;
  deliverables: string[];
  processLabel: string;
  processSteps: ProcessStep[];
  discoveryLabel: string;
  discoveryQuote: string;
  discoveryStats: ResearchStat[];
  conceptLabel: string;
  conceptOpeningLine1: string;
  conceptOpeningLine2: string;
  referenceCaption: string;
  inspirationQuote: string;
  inspirationBody1: string;
  inspirationBody2: string;
  threeDecisionsLabel: string;
  threeDecisionsTitle: string;
  decision01Label: string;
  decision01Title: string;
  decision01Body: string;
  decision02Label: string;
  decision02Title: string;
  decision02Body: string;
  decision02SwatchLabel: string;
  decision03Label: string;
  decision03Title: string;
  decision03Body: string;
  contextLabel: string;
  contextTitle: string;
  contextBody: string;
  outcomeLabel: string;
  outcomeTitle: string;
  outcomeBody: string;
}

export interface KobeBeefContent {
  heroEyebrow: string;
  heroTagline: string;
  tags: string[];
  overviewTitle: string;
  overviewBody1: string;
  overviewBody2: string;
  roleLabel: string;
  roleValue: string;
  yearLabel: string;
  yearValue: string;
  industryLabel: string;
  industryValue: string;
  briefLabel: string;
  briefTitle: string;
  briefBody1: string;
  briefBody2: string;
  deliverablesLabel: string;
  deliverables: string[];
  processLabel: string;
  processSteps: ProcessStep[];
  discoveryLabel: string;
  discoveryQuote: string;
  discoveryStats: ResearchStat[];
  nameLabel: string;
  nameTitleLine1: string;
  nameTitleLine2: string;
  nameBody1: string;
  nameBody2: string;
  nameBody3: string;
  missionLabel: string;
  missionTitle: string;
  visionLabel: string;
  visionTitle: string;
  coreValuesLabel: string;
  coreValues: string[];
  audienceLabel: string;
  audienceBody: string;
  audienceNote: string;
  logoLabel: string;
  logoTitleLine1: string;
  logoTitleLine2: string;
  logoContextLabel: string;
  logoContextTitle: string;
  logoContextBody1: string;
  logoContextBody2: string;
  logoSurfaceCaption: string;
  logoMarkLabel: string;
  logoMarkTitle: string;
  logoMarkBody: string;
  logoIconCaption: string;
  wordmarkLabel: string;
  wordmarkTitle: string;
  wordmarkBody1: string;
  wordmarkBody2: string;
  decisionsLabel: string;
  decisionsTitleLine1: string;
  decisionsTitleLine2: string;
  decisionsIntro: string;
  ribeyeLabel: string;
  ribeyeTitle: string;
  ribeyeBody1: string;
  ribeyeBody2: string;
  ribeyeCaption: string;
  marbleLabel: string;
  marbleTitle: string;
  marbleBody: string;
  marbleStep1Label: string;
  marbleStep1Title: string;
  marbleStep2Label: string;
  marbleStep2Title: string;
  marbleStep3Label: string;
  marbleStep3Title: string;
  colorLabel: string;
  colorTitle: string;
  colorBody1: string;
  colorBody2: string;
  colorSwatches: { categoryLabel: string; colorName: string }[];
  typographyLabel: string;
  typographyTitleLine1: string;
  typographyTitleLine2: string;
  typographyIntro: string;
  primaryTypefaceLabel: string;
  primaryTypefaceBody: string;
  secondaryTypefaceLabel: string;
  secondaryTypefaceBody: string;
  contextLabel: string;
  contextTitle: string;
  contextBody: string;
  outcomeLabel: string;
  outcomeTitle: string;
  outcomeBodyPrefix: string;
  outcomeBody1: string;
  outcomeBody2: string;
  outcomeBody3: string;
  outcomeBodySuffix: string;
}

export interface InfinityPetsContent {
  heroEyebrow: string;
  heroTaglinePrefix: string;
  heroTaglineAccent: string;
  heroTaglineSuffix: string;
  tags: string[];
  roleLabel: string;
  roleValue: string;
  yearLabel: string;
  yearValue: string;
  industryLabel: string;
  industryValue: string;
  rangeMetaLabel: string;
  rangeMetaValue: string;
  briefLabel: string;
  briefTitle: string;
  briefBody1: string;
  briefBody2: string;
  deliverablesLabel: string;
  deliverables: string[];
  processLabel: string;
  processSteps: ProcessStep[];
  discoveryLabel: string;
  discoveryQuote: string;
  discoveryStats: ResearchStat[];
  explorationLabel: string;
  explorationTitle: string;
  direction01Label: string;
  direction01Body: string;
  direction02Label: string;
  direction02Body: string;
  direction03Label: string;
  direction03Body: string;
  chosenBadge: string;
  characterLabel: string;
  characterTitleLine1: string;
  characterTitleLine2: string;
  characterBody: string;
  lineupCaption: string;
  colorSystemLabel: string;
  colorSystemTitle: string;
  rangeLabel: string;
  rangeTitleLine1: string;
  rangeTitleLine2: string;
  rangeBody: string;
  printLabel: string;
  printTitle: string;
  printBody: string;
  contextLabel: string;
  contextTitle: string;
  outcomeLabel: string;
  outcomeTitle: string;
  outcomeBody: string;
}
