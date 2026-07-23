import { useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Tag } from '../components/Tag';
import { PrimaryButton } from '../components/PrimaryButton';
import { Lightbox } from '../components/Lightbox';
import { NextProject } from '../components/NextProject';
import { useLang } from '../components/LangProvider';
import { useTheme } from '../components/ThemeProvider';
import enContent from '../data/projects/go-long/en';
import heContent from '../data/projects/go-long/he';

// Hero atmosphere
import hermonLandscape from '../../assets/projects/go-long/campaign/hermon-landscape.jpg';

// Brand wordmark + icon
import goLongWordmark from '../../assets/projects/go-long/go-long-wordmark.png';
import goLongIconWhite from '../../assets/projects/go-long/go-long-icon-white.png';

// Campaign visuals
import campaign1 from '../../assets/projects/go-long/campaign/portrait-1.png';
import campaign2 from '../../assets/projects/go-long/campaign/portrait-2.png';
import campaign3 from '../../assets/projects/go-long/campaign/portrait-3.png';
import campaign4 from '../../assets/projects/go-long/campaign/portrait-4.png';
import campaign5 from '../../assets/projects/go-long/campaign/portrait-5.png';

// Product mockups
import jacketPurple from '../../assets/projects/go-long/products/jacket-purple.png';
import jacketGrey from '../../assets/projects/go-long/products/jacket-grey.png';
import jacketBlue from '../../assets/projects/go-long/products/jacket-blue.png';
import beanieBlue from '../../assets/projects/go-long/products/beanie-blue.jpg';
import beanieGrey from '../../assets/projects/go-long/products/beanie-grey.jpg';
import tinContainer from '../../assets/projects/go-long/products/tin-container.png';
import gasStove from '../../assets/projects/go-long/products/gas-stove.jpg';

// Extended catalog
import catalog1 from '../../assets/projects/go-long/products/catalog-1.jpg';
import catalog2 from '../../assets/projects/go-long/products/catalog-2.jpg';
import doypack from '../../assets/projects/go-long/products/doypack.png';
import metalCup from '../../assets/projects/go-long/products/metal-cup.png';
import jacketWhite from '../../assets/projects/go-long/products/jacket-white.png';
import jerseyPurple from '../../assets/projects/go-long/products/jersey-purple.png';
import windbreaker from '../../assets/projects/go-long/products/windbreaker.png';

// Videos
import logoLoop from '../../assets/projects/go-long/videos/logo-loop.mp4';
import logoAnimation from '../../assets/projects/go-long/videos/logo-animation.mp4';

// Landscape sources & mosaics for "Color from the land" section
import hermonOriginal from '../../assets/projects/go-long/landscape/hermon-original.jpg';
import hermonMosaic from '../../assets/projects/go-long/landscape/hermon-mosaic.jpg';
import ramonOriginal from '../../assets/projects/go-long/landscape/ramon-original.jpg';
import ramonMosaic from '../../assets/projects/go-long/landscape/ramon-mosaic.jpg';
import golanOriginal from '../../assets/projects/go-long/landscape/golan-original.jpg';
import golanMosaic from '../../assets/projects/go-long/landscape/golan-mosaic.jpg';
import deadseaOriginal from '../../assets/projects/go-long/landscape/deadsea-original.jpg';
import deadseaMosaic from '../../assets/projects/go-long/landscape/deadsea-mosaic.jpg';
import { BackToWork } from '../components/BackToWork';

// Locations with extracted brand colors from mosaic processing
// Text fields (name/region/elevation/product) come from t.landscapes - this array
// holds only the image assets + palette, keyed and ordered identically to t.landscapes.
const landscapeAssets = [
  {
    key: 'hermon',
    original: hermonOriginal,
    mosaic: hermonMosaic,
    palette: ['#D6D4D2', '#BCC4CF', '#66686C', '#3D434F'],
  },
  {
    key: 'golan',
    original: golanOriginal,
    mosaic: golanMosaic,
    palette: ['#88A6B0', '#748B7A', '#788A45', '#455335'],
  },
  {
    key: 'ramon',
    original: ramonOriginal,
    mosaic: ramonMosaic,
    palette: ['#9B745A', '#846655', '#523826', '#2F1D0F'],
  },
  {
    key: 'deadsea',
    original: deadseaOriginal,
    mosaic: deadseaMosaic,
    palette: ['#786A54', '#6A6559', '#4A5A68', '#4C6682'],
  },
];

// All product images - used by both the gallery and the lightbox
const catalogImages = [
  { src: jacketPurple, alt: 'GO.LONG - Women\'s Down Jacket Purple' },
  { src: jacketBlue, alt: 'GO.LONG - Women\'s Down Jacket Blue' },
  { src: jacketGrey, alt: 'GO.LONG - Women\'s Down Jacket Grey' },
  { src: beanieBlue, alt: 'GO.LONG - Beanie Blue B2' },
  { src: beanieGrey, alt: 'GO.LONG - Beanie Grey B2' },
  { src: tinContainer, alt: 'GO.LONG - Solid Container C285' },
  { src: gasStove, alt: 'GO.LONG - Mobile Gas Stove GS400' },
  { src: catalog1, alt: 'GO.LONG - Brand Catalog 01' },
  { src: catalog2, alt: 'GO.LONG - Brand Catalog 02' },
  { src: jacketWhite, alt: 'GO.LONG - Men\'s Down Jacket A46' },
  { src: jerseyPurple, alt: 'GO.LONG - Men\'s Jersey T34' },
  { src: windbreaker, alt: 'GO.LONG - Metallized Windbreaker WB01' },
  { src: doypack, alt: 'GO.LONG - Doypack Packaging' },
  { src: metalCup, alt: 'GO.LONG - Metal Cup' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] } }
};

export function GoLongProject() {
  const { lang } = useLang();
  const t = lang === 'he' ? heContent : enContent;
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (i: number) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () => setLightboxIndex(i => i === null ? null : (i - 1 + catalogImages.length) % catalogImages.length);
  const nextImage = () => setLightboxIndex(i => i === null ? null : (i + 1) % catalogImages.length);

  return (
    <div className="bg-background">

      {/* CINEMATIC HERO with atmosphere background */}
      <section className="relative min-h-[90vh] lg:min-h-[100vh] flex items-end overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${hermonLandscape})`,
          }}
        />

        {/* Dark gradient overlay for text readability */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.2) 40%, rgba(0,0,0,0.7) 100%)',
          }}
        />

        {/* Subtle scanline overlay matching brand aesthetic */}
        <div
          className="absolute inset-0 pointer-events-none opacity-30 mix-blend-overlay"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 3px)',
          }}
        />

        {/* Content */}
        <div className="relative z-10 w-full px-4 md:px-6 pb-16 lg:pb-24 pt-32 lg:pt-40">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-12 lg:col-start-2"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } }
              }}
            >
              <BackToWork color="rgba(255,255,255,0.85)" className="mb-12" />

              <motion.div
                variants={fadeUp}
                className="flex items-center gap-3 mb-6"
              >
                <img src={goLongIconWhite} alt="" className="h-6 w-auto select-none opacity-90" draggable={false} />
                <p
                  className="text-xs uppercase tracking-[0.25em]"
                  style={{ color: 'rgba(255,255,255,0.7)' }}
                >
                  {t.heroEyebrow}
                </p>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="mb-8"
              >
                <img
                  src={goLongWordmark}
                  alt="GO.LONG"
                  className="w-full max-w-[600px] md:max-w-[800px] lg:max-w-[1100px] h-auto select-none"
                  draggable={false}
                  style={{
                    filter: 'brightness(0) invert(1) drop-shadow(0 2px 30px rgba(0,0,0,0.3))',
                  }}
                />
              </motion.div>

              <motion.p
                variants={fadeUp}
                className="text-xl lg:text-2xl max-w-2xl mb-10 leading-relaxed"
                style={{
                  color: 'rgba(255,255,255,0.9)',
                  fontFamily: 'var(--font-interface)',
                  fontWeight: 'var(--font-weight-normal)',
                }}
              >
                {t.heroTagline}
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
                {t.tags.map(tag => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-3 py-1.5 text-xs tracking-wide rounded-full border backdrop-blur-sm"
                    style={{
                      borderColor: 'rgba(255,255,255,0.3)',
                      color: 'rgba(255,255,255,0.95)',
                      backgroundColor: 'rgba(255,255,255,0.08)',
                      fontFamily: 'var(--font-interface)',
                      fontWeight: 'var(--font-weight-medium)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PROJECT META ─────────────────────────────────────────── */}
      <section className="bg-background border-b border-border py-16 lg:py-20">
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10">
                {t.meta.map(m => (
                  <div key={m.label}>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2">{m.label}</p>
                    <p className="text-sm lg:text-base text-foreground leading-snug" style={{ fontFamily: 'var(--font-interface)' }}>{m.value}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* ============================================================ */}
      {/* THE BRIEF                                                      */}
      {/* ============================================================ */}
      <section className="bg-background border-b border-border py-24 lg:py-32">
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">

            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2 mb-10 lg:mb-14"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{t.briefLabel}</p>
            </motion.div>

            <motion.div
              className="col-span-4 md:col-span-5 lg:col-span-8 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
            >
              <h2
                className="text-4xl lg:text-5xl xl:text-6xl mb-8 leading-[1.05]"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.03em' }}
              >
                {t.briefTitle}
              </h2>
              <p className="text-base lg:text-lg text-muted-foreground leading-relaxed mb-5">
                {t.briefBody1}
              </p>
              <p className="text-base lg:text-lg text-muted-foreground leading-relaxed">
                {t.briefBody2}
              </p>
            </motion.div>

            <motion.div
              className="col-span-4 md:col-span-3 lg:col-span-5 lg:col-start-11 mt-8 md:mt-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="rounded-2xl p-8 lg:p-10 h-full" style={{ border: '1px solid var(--border)', backgroundColor: 'rgba(0,0,0,0.025)' }}>
                  <p className="text-[10px] uppercase tracking-[0.3em] mb-8 text-muted-foreground">{t.briefDeliverablesLabel}</p>
                  {t.briefDeliverables.map((item, i) => (
                    <div key={item} className="flex items-start gap-5 py-5 border-t border-border last:pb-0">
                      <span className="text-xs tabular-nums text-muted-foreground shrink-0 mt-0.5">{'0' + (i + 1)}</span>
                      <p className="text-base text-foreground leading-snug">{item}</p>
                    </div>
                  ))}
                </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* PROCESS                                                        */}
      {/* ============================================================ */}
      <section className="bg-background border-t border-border py-24 lg:py-32">
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">

            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2 mb-16 lg:mb-20"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{t.processLabel}</p>
            </motion.div>

            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
                {t.processSteps.map(step => (
                  <motion.div
                    key={step.num}
                    variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] } } }}
                  >
                    <p className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground mb-6">{step.num}</p>
                    <h3
                      className="text-xl lg:text-2xl text-foreground mb-4 leading-snug"
                      style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.02em' }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-sm lg:text-base text-muted-foreground leading-relaxed">{step.body}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* PHILOSOPHY - "Built to go far" - dark statement section      */}
      {/* ============================================================ */}
      <section className="relative py-32 lg:py-48 overflow-hidden" style={{ backgroundColor: isDark ? '#111111' : 'var(--background)' }}>
        {/* Subtle pixel-grid pattern in background (echoes the brand typography) */}
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: isDark
              ? 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)'
              : 'linear-gradient(rgba(0,0,0,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.5) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        <div className="relative w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-20 lg:mb-28">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-xs uppercase tracking-[0.35em] mb-8" style={{ color: 'var(--blurple-main)' }}>
                {t.philosophyLabel}
              </p>
              <h2
                className="text-5xl md:text-7xl lg:text-[8rem] leading-[0.95] tracking-tight max-w-6xl"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 'var(--font-weight-medium)',
                  color: isDark ? '#FFFFFF' : 'var(--foreground)',
                  letterSpacing: '-0.04em',
                }}
              >
                {t.philosophyTitle}
              </h2>
            </motion.div>
          </div>

          {/* Three pillars - Tactical · Technical · Futuristic */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-6 lg:gap-8">
            {t.philosophyPillars.map((p, i) => (
              <motion.div
                key={p.num}
                className="col-span-4 md:col-span-8 lg:col-span-4 lg:col-start-auto"
                style={i === 0 ? { gridColumnStart: 2 } : undefined}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: 0.15 + i * 0.1, ease: [0.23, 1, 0.32, 1] }}
              >
                <div className="border-t pt-8" style={{ borderColor: isDark ? 'rgba(255,255,255,0.15)' : 'var(--border)' }}>
                  <p
                    className="text-xs tracking-[0.3em] mb-6"
                    style={{ color: isDark ? 'rgba(255,255,255,0.5)' : 'var(--muted-foreground)', fontFamily: 'var(--font-interface)' }}
                  >
                    {p.num}
                  </p>
                  <h3
                    className="text-3xl lg:text-4xl mb-5 tracking-tight"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 'var(--font-weight-medium)',
                      color: isDark ? '#FFFFFF' : 'var(--foreground)',
                    }}
                  >
                    {p.title}
                  </h3>
                  <p
                    className="text-base lg:text-lg leading-relaxed"
                    style={{ color: isDark ? 'rgba(255,255,255,0.7)' : 'var(--muted-foreground)' }}
                  >
                    {p.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
            {/* RESEARCH / DISCOVERY                                           */}
      {/* ============================================================ */}
      <section className="py-24 lg:py-32" style={{ backgroundColor: isDark ? '#111111' : 'var(--background)' }}>
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">

            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2 mb-16 lg:mb-20"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-[10px] uppercase tracking-[0.3em] mb-5 text-neutral-500">{t.discoveryLabel}</p>
              <p
                className="text-xl lg:text-2xl max-w-xl"
                style={{ color: isDark ? 'rgba(255,255,255,0.45)' : 'var(--muted-foreground)', fontFamily: 'var(--font-interface)', fontStyle: 'italic' }}
              >
                {t.discoveryTagline}
              </p>
            </motion.div>

            {/* Market Gap Visualization */}
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2 mb-16"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="rounded-xl p-8 lg:p-12" style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.025)', border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid var(--border)' }}>
                <p className="text-[10px] uppercase tracking-[0.3em] mb-8 text-neutral-500">{t.discoveryMarketPositioningLabel}</p>
                <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                  <svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 w-full h-full">
                    {/* Grid lines */}
                    <line x1="400" y1="20" x2="400" y2="430" stroke={isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"} strokeWidth="1" />
                    <line x1="10" y1="225" x2="790" y2="225" stroke={isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"} strokeWidth="1" />
                    {/* Y axis label - Premium */}
                    <text x="405" y="30" fill={isDark ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.4)"} fontSize="11" fontFamily="Satoshi Variable, sans-serif" letterSpacing="2">PREMIUM</text>
                    {/* Y axis label - Generic */}
                    <text x="405" y="422" fill={isDark ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.4)"} fontSize="11" fontFamily="Satoshi Variable, sans-serif" letterSpacing="2">GENERIC</text>
                    {/* X axis label - Global */}
                    <text x="18" y="219" fill={isDark ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.4)"} fontSize="11" fontFamily="Satoshi Variable, sans-serif" letterSpacing="2">GLOBAL</text>
                    {/* X axis label - Local */}
                    <text x="720" y="219" fill={isDark ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.4)"} fontSize="11" fontFamily="Satoshi Variable, sans-serif" letterSpacing="2">LOCAL</text>
                    {/* Global + Premium quadrant (top-left) */}
                    <circle cx="155" cy="90" r="32" fill={isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.04)"} stroke={isDark ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.25)"} strokeWidth="1.5" />
                    <text x="155" y="95" textAnchor="middle" fill={isDark ? "rgba(255,255,255,0.75)" : "rgba(0,0,0,0.75)"} fontSize="11" fontFamily="Satoshi Variable, sans-serif" fontWeight="500">Patagonia</text>
                    <circle cx="260" cy="128" r="28" fill={isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.04)"} stroke={isDark ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.25)"} strokeWidth="1.5" />
                    <text x="260" y="133" textAnchor="middle" fill={isDark ? "rgba(255,255,255,0.75)" : "rgba(0,0,0,0.75)"} fontSize="11" fontFamily="Satoshi Variable, sans-serif" fontWeight="500">Arc'teryx</text>
                    <circle cx="180" cy="170" r="30" fill={isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.04)"} stroke={isDark ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.25)"} strokeWidth="1.5" />
                    <text x="180" y="175" textAnchor="middle" fill={isDark ? "rgba(255,255,255,0.75)" : "rgba(0,0,0,0.75)"} fontSize="11" fontFamily="Satoshi Variable, sans-serif" fontWeight="500">The North Face</text>
                    {/* Local + Generic quadrant (bottom-right) - Israeli brands */}
                    <circle cx="590" cy="310" r="32" fill={isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.03)"} stroke={isDark ? "rgba(255,255,255,0.22)" : "rgba(0,0,0,0.18)"} strokeWidth="1.5" />
                    <text x="590" y="305" textAnchor="middle" fill={isDark ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.55)"} fontSize="11" fontFamily="Satoshi Variable, sans-serif" fontWeight="500">למטייל</text>
                    <circle cx="670" cy="355" r="27" fill={isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.03)"} stroke={isDark ? "rgba(255,255,255,0.22)" : "rgba(0,0,0,0.18)"} strokeWidth="1.5" />
                    <text x="670" y="360" textAnchor="middle" fill={isDark ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.55)"} fontSize="11" fontFamily="Satoshi Variable, sans-serif" fontWeight="500">ריקושט</text>
                    {/* GO.LONG in top-right (local + premium) = the gap */}
                    <circle cx="640" cy="88" r="48" fill="rgba(89,101,242,0.12)" stroke="rgba(89,101,242,0.5)" strokeWidth="1.5" strokeDasharray="5,3" />
                    <text x="640" y="82" textAnchor="middle" fill="#5965F2" fontSize="13" fontFamily="Satoshi Variable, sans-serif" fontWeight="600" letterSpacing="1">GO.LONG</text>
                    <text x="640" y="100" textAnchor="middle" fill="rgba(89,101,242,0.7)" fontSize="10" fontFamily="Satoshi Variable, sans-serif">{t.discoveryGapLabel}</text>
                    {/* Arrow pointing to gap */}
                    <path d="M 350 180 Q 490 140 592 100" stroke="rgba(89,101,242,0.3)" strokeWidth="1" fill="none" strokeDasharray="4,4" markerEnd="url(#arrow)" />
                    <defs>
                      <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                        <path d="M0,0 L0,6 L8,3 z" fill="rgba(89,101,242,0.5)" />
                      </marker>
                    </defs>
                  </svg>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10">
                {t.discoveryStats.map(({ stat, label }) => (
                  <motion.div
                    key={stat}
                    variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] } } }}
                  >
                    <div className="border-t pt-6" style={{ borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'var(--border)' }}>
                      <p
                        className="text-5xl lg:text-6xl mb-3 leading-none"
                        style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', color: isDark ? 'rgba(255,255,255,0.85)' : 'var(--foreground)' }}
                      >
                        {stat}
                      </p>
                      <p className="text-sm leading-relaxed" style={{ color: isDark ? 'rgba(255,255,255,0.4)' : 'var(--muted-foreground)' }}>{label}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ============================================================ */}


      

      {/* ============================================================ */}
      {/* Logo Loop 3D Video - split layout: video left (5:4), text right */}
      <section className="bg-background border-t border-border py-24 lg:py-32">
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-6 lg:gap-3 items-center">

            {/* Video - left side, 5:4 aspect ratio */}
            <motion.div
              className="col-span-4 md:col-span-4 lg:col-span-7 lg:col-start-2 order-2 lg:order-1"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="aspect-[5/4] rounded-lg overflow-hidden bg-black">
                <video
                  src={logoLoop}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* Text - right side */}
            <motion.div
              className="col-span-4 md:col-span-4 lg:col-span-6 lg:col-start-10 order-1 lg:order-2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
              }}
            >
              <motion.p
                variants={fadeUp}
                className="text-xs uppercase tracking-widest mb-4"
                style={{ color: 'var(--blurple-main)' }}
              >
                {t.identityLabel}
              </motion.p>
              <motion.h2
                variants={fadeUp}
                className="text-4xl lg:text-5xl text-foreground tracking-tight mb-6"
              >
                {t.identityTitle}
              </motion.h2>
              <motion.p
                variants={fadeUp}
                className="text-lg text-muted-foreground leading-relaxed"
              >
                {t.identityBody}
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>


      {/* ============================================================ */}
      {/* COLOR FROM THE LAND - the mosaic story                       */}
      {/* ============================================================ */}
      <section className="bg-background border-t border-border py-32 lg:py-40">
        <div className="w-full px-4 md:px-6">

          {/* Section opener */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-20 lg:mb-28">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-xs uppercase tracking-[0.35em] mb-8" style={{ color: 'var(--blurple-main)' }}>
                {t.colorLabel}
              </p>
              <h2
                className="text-5xl lg:text-7xl text-foreground tracking-tight mb-8 leading-[1.0] max-w-5xl"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.03em' }}
              >
                {t.colorTitle1}
                <br />
                <span style={{ color: 'var(--blurple-main)', fontFamily: 'var(--font-accent)' }}>{t.colorTitleAccent}</span>
              </h2>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-3xl">
                {t.colorBody}
              </p>
            </motion.div>
          </div>

          {/* Process explanation - 3 step diagram */}
          <motion.div
            className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-24 lg:mb-32"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2">
              <div className="bg-card border border-border rounded-xl p-8 lg:p-12">
                <p className="text-xs uppercase tracking-[0.25em] mb-8 text-muted-foreground">{t.colorMethodLabel}</p>
                <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-8 md:gap-6 items-center">
                  {/* Step 1 */}
                  <div className="text-center md:text-left">
                    <div
                      className="aspect-square w-full max-w-[160px] mx-auto md:mx-0 mb-4 rounded-lg overflow-hidden"
                      style={{ backgroundImage: `url(${hermonOriginal})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                    />
                    <p className="text-xs uppercase tracking-[0.25em] mb-2" style={{ color: 'var(--blurple-main)' }}>{t.colorStep1Label}</p>
                    <p className="text-base font-medium text-foreground mb-1">{t.colorStep1Title}</p>
                    <p className="text-sm text-muted-foreground">{t.colorStep1Body}</p>
                  </div>
                  {/* Arrow 1 */}
                  <div className="hidden md:flex items-center justify-center text-muted-foreground rotate-0">
                    <svg width="40" height="20" viewBox="0 0 40 20" fill="none" style={{ transform: lang === 'he' ? 'scaleX(-1)' : 'none' }}>
                      <path d="M0 10 L32 10 M22 2 L32 10 L22 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  {/* Step 2 */}
                  <div className="text-center md:text-left">
                    <div
                      className="aspect-square w-full max-w-[160px] mx-auto md:mx-0 mb-4 rounded-lg overflow-hidden"
                      style={{ backgroundImage: `url(${hermonMosaic})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                    />
                    <p className="text-xs uppercase tracking-[0.25em] mb-2" style={{ color: 'var(--blurple-main)' }}>{t.colorStep2Label}</p>
                    <p className="text-base font-medium text-foreground mb-1">{t.colorStep2Title}</p>
                    <p className="text-sm text-muted-foreground">{t.colorStep2Body}</p>
                  </div>
                  {/* Arrow 2 */}
                  <div className="hidden md:flex items-center justify-center text-muted-foreground">
                    <svg width="40" height="20" viewBox="0 0 40 20" fill="none" style={{ transform: lang === 'he' ? 'scaleX(-1)' : 'none' }}>
                      <path d="M0 10 L32 10 M22 2 L32 10 L22 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  {/* Step 3 */}
                  <div className="text-center md:text-left">
                    <div className="aspect-square w-full max-w-[160px] mx-auto md:mx-0 mb-4 rounded-lg overflow-hidden flex flex-col">
                      <div className="flex-1" style={{ backgroundColor: '#D6D4D2' }} />
                      <div className="flex-1" style={{ backgroundColor: '#BCC4CF' }} />
                      <div className="flex-1" style={{ backgroundColor: '#66686C' }} />
                      <div className="flex-1" style={{ backgroundColor: '#3D434F' }} />
                    </div>
                    <p className="text-xs uppercase tracking-[0.25em] mb-2" style={{ color: 'var(--blurple-main)' }}>{t.colorStep3Label}</p>
                    <p className="text-base font-medium text-foreground mb-1">{t.colorStep3Title}</p>
                    <p className="text-sm text-muted-foreground">{t.colorStep3Body}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 4 landscapes - editorial rows */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-12 lg:mb-16">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                {t.colorLandscapesNote}
              </p>
            </motion.div>
          </div>

          {/* Landscape rows - one per location */}
          <div className="space-y-12 lg:space-y-16">
            {landscapeAssets.map((asset, i) => {
              const loc = t.landscapes.find(l => l.key === asset.key)!;
              return (
              <motion.div
                key={asset.key}
                className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-4 lg:gap-6 items-stretch"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, delay: i * 0.05, ease: [0.23, 1, 0.32, 1] }}
              >
                {/* Original photograph */}
                <div className="col-span-4 md:col-span-4 lg:col-span-6 lg:col-start-2">
                  <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-card border border-border">
                    <img src={asset.original} alt={`${loc.name} landscape`} className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full backdrop-blur-md" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-white">{t.colorSourceLabel}</p>
                    </div>
                  </div>
                </div>

                {/* Mosaic version */}
                <div className="col-span-4 md:col-span-4 lg:col-span-4">
                  <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-card border border-border">
                    <img src={asset.mosaic} alt={`${loc.name} mosaic`} className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full backdrop-blur-md" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-white">{t.colorMosaicLabel}</p>
                    </div>
                  </div>
                </div>

                {/* Palette + meta */}
                <div className="col-span-4 md:col-span-8 lg:col-span-4">
                  <div className="h-full flex flex-col justify-between bg-card border border-border rounded-lg p-6">
                    <div>
                      <p className="text-xs uppercase tracking-[0.25em] mb-3 text-muted-foreground">
                        {loc.region} · {loc.elevation}
                      </p>
                      <h3
                        className="text-2xl lg:text-3xl mb-5 tracking-tight text-foreground"
                        style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)' }}
                      >
                        {loc.name}
                      </h3>
                      {/* Color swatches */}
                      <div className="grid grid-cols-4 gap-2 mb-5">
                        {asset.palette.map(hex => (
                          <div key={hex} className="flex flex-col gap-1.5">
                            <div className="aspect-square rounded-md border border-border" style={{ backgroundColor: hex }} />
                            <p className="text-[10px] tracking-wider text-muted-foreground font-mono">{hex}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="pt-4 border-t border-border">
                      <p className="text-xs uppercase tracking-[0.2em] mb-1 text-muted-foreground">{t.colorPowersLabel}</p>
                      <p className="text-sm text-foreground leading-snug">{loc.product}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
              );
            })}
          </div>

          {/* Closing note */}
          <motion.div
            className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mt-20 lg:mt-28"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="col-span-4 md:col-span-8 lg:col-span-10 lg:col-start-2">
              <p
                className="text-2xl lg:text-3xl text-foreground leading-[1.3] tracking-tight"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)' }}
              >
                {t.colorClosingPart1} <em style={{ fontFamily: 'var(--font-accent)', color: 'var(--blurple-main)' }}>{t.colorClosingHermonBlue}</em> {t.colorClosingPart2} <em style={{ fontFamily: 'var(--font-accent)', color: 'var(--blurple-main)' }}>{t.colorClosingRamonBrown}</em>
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Logo Animation Intro Video */}
      <motion.section
        className="bg-background border-t border-border py-16 lg:py-20"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
      >
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2">
              <div className="aspect-video rounded-lg overflow-hidden bg-black">
                <video
                  src={logoAnimation}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Product Applications - all clickable, opens lightbox */}
      <section className="bg-card border-t border-border py-24 lg:py-32">
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-16">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
            >
              <p className="text-xs uppercase tracking-widest mb-4" style={{ color: 'var(--blurple-main)' }}>{t.applicationsLabel}</p>
              <h2 className="text-4xl lg:text-5xl text-foreground tracking-tight mb-4">{t.applicationsTitle}</h2>
              <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                {t.applicationsBody}
              </p>
            </motion.div>
          </div>

          {/* Row 1 - three women's jackets */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-4 lg:gap-6 mb-4 lg:mb-6">
            {[
              { src: jacketPurple, idx: 0 },
              { src: jacketBlue, idx: 1 },
              { src: jacketGrey, idx: 2 },
            ].map(({ src, idx }, i) => (
              <motion.button
                key={idx}
                onClick={() => openLightbox(idx)}
                className="col-span-4 md:col-span-4 lg:col-span-5 group cursor-pointer text-left"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
                whileHover={{ y: -4 }}
              >
                <div className="aspect-[3/4] rounded-lg overflow-hidden bg-[var(--card)] border" style={{ borderColor: 'var(--neutral-20)' }}>
                  <img src={src} alt={catalogImages[idx].alt} className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                </div>
              </motion.button>
            ))}
          </div>

          {/* Row 2 - beanies + tin + stove */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-4 lg:gap-6 mb-4 lg:mb-6">
            <motion.button
              onClick={() => openLightbox(3)}
              className="col-span-2 md:col-span-4 lg:col-span-4 lg:col-start-2 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-square rounded-lg overflow-hidden bg-[var(--card)] border" style={{ borderColor: 'var(--neutral-20)' }}>
                <img src={beanieBlue} alt={catalogImages[3].alt} className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>
            <motion.button
              onClick={() => openLightbox(4)}
              className="col-span-2 md:col-span-4 lg:col-span-4 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-square rounded-lg overflow-hidden bg-[var(--card)] border" style={{ borderColor: 'var(--neutral-20)' }}>
                <img src={beanieGrey} alt={catalogImages[4].alt} className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>
            <motion.button
              onClick={() => openLightbox(5)}
              className="col-span-2 md:col-span-4 lg:col-span-3 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-square rounded-lg overflow-hidden bg-[var(--card)] border flex items-center justify-center p-4" style={{ borderColor: 'var(--neutral-20)' }}>
                <img src={tinContainer} alt={catalogImages[5].alt} className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>
            <motion.button
              onClick={() => openLightbox(6)}
              className="col-span-2 md:col-span-4 lg:col-span-3 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-square rounded-lg overflow-hidden bg-[var(--card)] border flex items-center justify-center p-4" style={{ borderColor: 'var(--neutral-20)' }}>
                <img src={gasStove} alt={catalogImages[6].alt} className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>
          </div>

          {/* Row 3 - extended catalog */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-4 lg:gap-6">
            {/* Catalog 1 - large landscape left */}
            <motion.button
              onClick={() => openLightbox(7)}
              className="col-span-4 md:col-span-8 lg:col-span-9 lg:col-start-2 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-[3/2] rounded-lg overflow-hidden bg-background border" style={{ borderColor: 'var(--neutral-20)' }}>
                <img src={catalog1} alt={catalogImages[7].alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>

            {/* Jacket white right */}
            <motion.button
              onClick={() => openLightbox(9)}
              className="col-span-4 md:col-span-4 lg:col-span-5 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-[3/2] rounded-lg overflow-hidden bg-[var(--card)] border" style={{ borderColor: 'var(--neutral-20)' }}>
                <img src={jacketWhite} alt={catalogImages[9].alt} className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>

            {/* Jersey */}
            <motion.button
              onClick={() => openLightbox(10)}
              className="col-span-2 md:col-span-4 lg:col-span-5 lg:col-start-2 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-square rounded-lg overflow-hidden bg-[var(--card)] border" style={{ borderColor: 'var(--neutral-20)' }}>
                <img src={jerseyPurple} alt={catalogImages[10].alt} className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>

            {/* Windbreaker */}
            <motion.button
              onClick={() => openLightbox(11)}
              className="col-span-2 md:col-span-4 lg:col-span-5 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-square rounded-lg overflow-hidden bg-[var(--card)] border" style={{ borderColor: 'var(--neutral-20)' }}>
                <img src={windbreaker} alt={catalogImages[11].alt} className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>

            {/* Doypack */}
            <motion.button
              onClick={() => openLightbox(12)}
              className="col-span-2 md:col-span-4 lg:col-span-4 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-square rounded-lg overflow-hidden bg-[var(--card)] border" style={{ borderColor: 'var(--neutral-20)' }}>
                <img src={doypack} alt={catalogImages[12].alt} className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>

            {/* Catalog 2 - large landscape */}
            <motion.button
              onClick={() => openLightbox(8)}
              className="col-span-4 md:col-span-8 lg:col-span-9 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-[3/2] rounded-lg overflow-hidden bg-background border" style={{ borderColor: 'var(--neutral-20)' }}>
                <img src={catalog2} alt={catalogImages[8].alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>

            {/* Metal cup */}
            <motion.button
              onClick={() => openLightbox(13)}
              className="col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-11 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.35, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-[3/2] rounded-lg overflow-hidden bg-[var(--card)] border" style={{ borderColor: 'var(--neutral-20)' }}>
                <img src={metalCup} alt={catalogImages[13].alt} className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>
          </div>
        </div>
      </section>

      <section className="bg-card border-t border-border py-24 lg:py-32">
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-16">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
            >
              <p className="text-xs uppercase tracking-widest mb-4" style={{ color: 'var(--blurple-main)' }}>{t.campaignLabel}</p>
              <h2 className="text-4xl lg:text-5xl text-foreground tracking-tight mb-4">{t.campaignTitle}</h2>
              <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                {t.campaignBody}
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 lg:gap-6">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-10 lg:col-start-2"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="aspect-[4/5] rounded-lg overflow-hidden bg-black">
                <img src={campaign1} alt="GO.LONG - Mount Hermon Campaign" className="w-full h-full object-cover" loading="lazy" />
              </div>
            </motion.div>

            <motion.div
              className="col-span-4 md:col-span-4 lg:col-span-4 flex flex-col gap-6"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="aspect-[4/5] rounded-lg overflow-hidden bg-black flex-1">
                <img src={campaign2} alt="GO.LONG Campaign 2" className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="aspect-[4/5] rounded-lg overflow-hidden bg-black flex-1">
                <img src={campaign3} alt="GO.LONG Campaign 3" className="w-full h-full object-cover" loading="lazy" />
              </div>
            </motion.div>

            <motion.div
              className="col-span-4 md:col-span-4 lg:col-span-7 lg:col-start-2 mt-0 lg:mt-6"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="aspect-[4/5] rounded-lg overflow-hidden bg-black">
                <img src={campaign4} alt="GO.LONG Campaign 4" className="w-full h-full object-cover" loading="lazy" />
              </div>
            </motion.div>
            <motion.div
              className="col-span-4 md:col-span-4 lg:col-span-7 mt-0 lg:mt-6"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="aspect-[4/5] rounded-lg overflow-hidden bg-black">
                <img src={campaign5} alt="GO.LONG Campaign 5" className="w-full h-full object-cover" loading="lazy" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Outcome */}
      <section className="bg-background border-t border-border py-24 lg:py-32">
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-10 lg:col-start-4 text-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
            >
              <h2 className="text-4xl text-foreground mb-8 tracking-tight">{t.outcomeTitle}</h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {t.outcomeBody}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Next Project */}
      <NextProject next="lookin" />

      {/* Lightbox modal */}
      <Lightbox
        images={catalogImages}
        currentIndex={lightboxIndex}
        onClose={closeLightbox}
        onPrev={prevImage}
        onNext={nextImage}
      />
    </div>
  );
}
