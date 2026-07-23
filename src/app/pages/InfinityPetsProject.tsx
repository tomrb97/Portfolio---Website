import { useState, useCallback } from 'react';
import { motion } from 'motion/react';
import { NextProject } from '../components/NextProject';
import { Lightbox } from '../components/Lightbox';
import { useLang } from '../components/LangProvider';
import { useTheme } from '../components/ThemeProvider';
import enContent from '../data/projects/infinity-pets/en';
import heContent from '../data/projects/infinity-pets/he';

// Brand assets
import logoIcon from '../../assets/projects/infinity-pets/brand/logo-icon.png';
import logoIconWhite from '../../assets/projects/infinity-pets/brand/logo-icon-white.png';
import wordmark from '../../assets/projects/infinity-pets/brand/wordmark.png';
import wordmarkLockup from '../../assets/projects/infinity-pets/brand/wordmark-lockup.png';
import wordmarkHorizontal from '../../assets/projects/infinity-pets/brand/wordmark-horizontal.png';
import wordmarkDark from '../../assets/projects/infinity-pets/brand/wordmark-dark.png';

// Lifestyle + product imagery
import heroImg from '../../assets/projects/infinity-pets/lifestyle/hero.jpg';
import lineupImg from '../../assets/projects/infinity-pets/lifestyle/lineup.jpg';
import originalImg from '../../assets/projects/infinity-pets/lifestyle/original.jpg';
import greenTeaImg from '../../assets/projects/infinity-pets/lifestyle/green-tea.jpg';
import lavenderImg from '../../assets/projects/infinity-pets/lifestyle/lavender.jpg';
import peachImg from '../../assets/projects/infinity-pets/lifestyle/peach.jpg';
import activeCarbonImg from '../../assets/projects/infinity-pets/lifestyle/active-carbon.jpg';
import flatlayBowls from '../../assets/projects/infinity-pets/lifestyle/flatlay-bowls.jpg';
import flatlayAngled from '../../assets/projects/infinity-pets/lifestyle/flatlay-angled.jpg';
import trioPodium from '../../assets/projects/infinity-pets/lifestyle/trio-podium.jpg';
import carbonPodium from '../../assets/projects/infinity-pets/lifestyle/carbon-podium.jpg';

// Macro print details
import macroOriginal from '../../assets/projects/infinity-pets/products/macro-original.jpg';
import macroPeach from '../../assets/projects/infinity-pets/products/macro-peach.jpg';
import macroLavender from '../../assets/projects/infinity-pets/products/macro-lavender.jpg';
import macroCarbon from '../../assets/projects/infinity-pets/products/macro-carbon.jpg';
import { BackToWork } from '../components/BackToWork';

// Brand palette
const IP_MAGENTA = '#F20675';   // the mark - hot magenta
const IP_INK = '#16101A';       // near-black with a violet undertone
const IP_CREAM = '#ECE4D8';     // warm studio cream (matches hero set)

const EASE = [0.23, 1, 0.32, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

// The five product variants
const flavors = [
  { name: 'Original', color: 'Mustard', hex: '#F5A623', img: originalImg },
  { name: 'Green Tea', color: 'Lime', hex: '#A2C037', img: greenTeaImg },
  { name: 'Lavender', color: 'Lilac', hex: '#BBA6DC', img: lavenderImg },
  { name: 'Peach', color: 'Coral', hex: '#EE9E72', img: peachImg },
  { name: 'Active Carbon', color: 'Graphite', hex: '#8C9095', img: activeCarbonImg },
];

// Macro print details
const macros = [
  { img: macroOriginal, label: 'Original' },
  { img: macroPeach, label: 'Peach' },
  { img: macroLavender, label: 'Lavender' },
  { img: macroCarbon, label: 'Active Carbon' },
];

// Full color system: the mark plus the five variant tones
const colorSystem = [
  { name: 'Infinity Magenta', hex: IP_MAGENTA, role: 'The mark' },
  { name: 'Mustard', hex: '#F5A623', role: 'Original' },
  { name: 'Lime', hex: '#A2C037', role: 'Green Tea' },
  { name: 'Lilac', hex: '#BBA6DC', role: 'Lavender' },
  { name: 'Coral', hex: '#EE9E72', role: 'Peach' },
  { name: 'Graphite', hex: '#8C9095', role: 'Active Carbon' },
];

// Unified gallery
const galleryImages = [
  { src: flatlayBowls, alt: 'Infinity Pets full range flatlay with litter bowls' },
  { src: trioPodium, alt: 'Three Infinity Pets bags on a podium' },
  { src: lavenderImg, alt: 'Lavender bag styled with fresh lavender' },
  { src: flatlayAngled, alt: 'Five Infinity Pets bags arranged on cream' },
  { src: greenTeaImg, alt: 'Green Tea bag beside a filled litter tray' },
  { src: carbonPodium, alt: 'Active Carbon bag on a studio podium' },
];

export function InfinityPetsProject() {
  const { lang } = useLang();
  const t = lang === 'he' ? heContent : enContent;
  const tags = t.tags;
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = useCallback((i: number) => setLightboxIndex(i), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const prevImage = useCallback(
    () => setLightboxIndex((i) => (i === null ? null : (i - 1 + galleryImages.length) % galleryImages.length)),
    []
  );
  const nextImage = useCallback(
    () => setLightboxIndex((i) => (i === null ? null : (i + 1) % galleryImages.length)),
    []
  );

  return (
    <div className="bg-background">

      {/* ============================================================ */}
      {/* HERO - bright, airy, product on the right                    */}
      {/* ============================================================ */}
      <section
        className="relative min-h-[90vh] lg:min-h-[100vh] flex items-end overflow-hidden"
        style={{ backgroundColor: IP_CREAM }}
      >
        {/* Trio + plant background */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${heroImg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'right center',
          }}
        />

        {/* Left-to-right cream gradient for text legibility */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(90deg, ${IP_CREAM} 0%, rgba(236,228,216,0.85) 32%, rgba(236,228,216,0.15) 64%, transparent 100%)`,
          }}
        />

        {/* Bottom fade */}
        <div
          className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
          style={{ background: `linear-gradient(180deg, transparent 0%, ${IP_CREAM} 100%)` }}
        />

        {/* Hero content */}
        <div className="relative z-10 w-full px-4 md:px-6 pb-20 lg:pb-32 pt-32 lg:pt-40">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-9 lg:col-start-2"
              variants={stagger}
              initial="hidden"
              animate="visible"
            >
              <BackToWork color="rgba(22,16,26,0.72)" className="mb-8" />

              {/* Eyebrow with mark */}
              <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
                <img src={logoIcon} alt="" className="h-7 lg:h-8 w-auto select-none" draggable={false} />
                <p
                  className="text-xs uppercase tracking-[0.4em]"
                  style={{ color: IP_INK, fontFamily: 'var(--font-interface)', fontWeight: 'var(--font-weight-medium)' }}
                >
                  {t.heroEyebrow}
                </p>
              </motion.div>

              {/* Wordmark */}
              <motion.div variants={fadeUp} className="mb-8 lg:mb-10">
                <img
                  src={wordmark}
                  alt="Infinity Pets"
                  className="w-full max-w-[440px] md:max-w-[560px] lg:max-w-[700px] h-auto select-none"
                  draggable={false}
                />
              </motion.div>

              {/* Tagline */}
              <motion.p
                variants={fadeUp}
                className="text-xl md:text-2xl lg:text-3xl max-w-2xl leading-[1.35] mb-12"
                style={{ fontFamily: 'var(--font-interface)', color: IP_INK }}
              >
                {t.heroTaglinePrefix}<em style={{ fontFamily: 'var(--font-accent)', color: IP_MAGENTA }}>{t.heroTaglineAccent}</em>{t.heroTaglineSuffix}
              </motion.p>

              {/* Tag chips */}
              <motion.div variants={fadeUp} className="flex flex-wrap gap-2.5">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs uppercase tracking-[0.2em] px-4 py-2 rounded-full"
                    style={{
                      color: IP_INK,
                      backgroundColor: 'rgba(255,255,255,0.55)',
                      border: '1px solid rgba(22,16,26,0.18)',
                      backdropFilter: 'blur(6px)',
                      fontFamily: 'var(--font-interface)',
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

      {/* ============================================================ */}
      {/* OVERVIEW META                                                 */}
      {/* ============================================================ */}
      <section className="bg-background border-b border-border py-16 lg:py-20">
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={stagger}
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10">
                {[
                  { label: t.roleLabel, value: t.roleValue },
                  { label: t.yearLabel, value: t.yearValue },
                  { label: t.industryLabel, value: t.industryValue },
                  { label: t.rangeMetaLabel, value: t.rangeMetaValue },
                ].map((m) => (
                  <motion.div key={m.label} variants={fadeUp}>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2">{m.label}</p>
                    <p className="text-sm lg:text-base text-foreground leading-snug" style={{ fontFamily: 'var(--font-interface)' }}>{m.value}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}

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
                  <p className="text-[10px] uppercase tracking-[0.3em] mb-8 text-muted-foreground">{t.deliverablesLabel}</p>
                  {t.deliverables.map((item, i) => (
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

      {/* DISCOVERY                                                       */}
      {/* ============================================================ */}
      <section className="py-24 lg:py-32" style={{ backgroundColor: isDark ? IP_INK : 'var(--background)' }}>
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">

            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2 mb-16 lg:mb-20"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-[10px] uppercase tracking-[0.3em] mb-5" style={{ color: isDark ? 'rgba(242,6,117,0.5)' : IP_MAGENTA }}>{t.discoveryLabel}</p>
              <p
                className="text-xl lg:text-2xl max-w-xl"
                style={{ color: isDark ? 'rgba(255,255,255,0.45)' : 'var(--muted-foreground)', fontFamily: 'var(--font-interface)', fontStyle: 'italic' }}
              >
                {t.discoveryQuote}
              </p>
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
                    <div className="border-t pt-6" style={{ borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'var(--border)' }}>
                      <p
                        className="text-5xl lg:text-6xl mb-3 leading-none"
                        style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', color: IP_MAGENTA }}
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
      {/* LOGO EXPLORATION - 00                                          */}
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
              <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-6">{t.explorationLabel}</p>
              <h2
                className="text-3xl lg:text-4xl text-foreground leading-snug max-w-2xl"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.02em' }}
              >
                {t.explorationTitle}
              </h2>
            </motion.div>

            {/* 3 directions - text + lockup variants */}
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15 } } }}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">

                {/* Direction 01 */}
                <motion.div
                  variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.23, 1, 0.32, 1] } } }}
                >
                  <div className="rounded-2xl overflow-hidden mb-6" style={{ backgroundColor: '#F5F5F5', aspectRatio: '4/3' }}>
                    <div className="w-full h-full flex items-center justify-center p-8">
                      <img src={wordmarkDark} alt="Direction 01 - Wordmark" className="w-full max-w-[200px] h-auto object-contain select-none" draggable={false} />
                    </div>
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">{t.direction01Label}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{t.direction01Body}</p>
                </motion.div>

                {/* Direction 02 */}
                <motion.div
                  variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.23, 1, 0.32, 1] } } }}
                >
                  <div className="rounded-2xl overflow-hidden mb-6" style={{ backgroundColor: IP_INK, aspectRatio: '4/3' }}>
                    <div className="w-full h-full flex items-center justify-center p-8">
                      <img src={wordmarkHorizontal} alt="Direction 02 - Horizontal" className="w-full max-w-[220px] h-auto object-contain select-none" draggable={false} />
                    </div>
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">{t.direction02Label}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{t.direction02Body}</p>
                </motion.div>

                {/* Direction 03 - CHOSEN */}
                <motion.div
                  variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.23, 1, 0.32, 1] } } }}
                >
                  <div className="rounded-2xl overflow-hidden mb-6 relative" style={{ backgroundColor: IP_MAGENTA, aspectRatio: '4/3' }}>
                    <div className="w-full h-full flex items-center justify-center p-8">
                      <img src={wordmarkLockup} alt="Direction 03 - Full lockup - CHOSEN" className="w-full max-w-[180px] h-auto object-contain select-none" draggable={false} />
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="text-[9px] uppercase tracking-[0.3em] px-2 py-1 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: '#FFFFFF' }}>{t.chosenBadge}</span>
                    </div>
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.3em] mb-3" style={{ color: IP_MAGENTA }}>{t.direction03Label}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{t.direction03Body}</p>
                </motion.div>

              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 01 - THE MARK                                         */}
      {/* ============================================================ */}
      <section className="bg-background py-24 lg:py-40 overflow-hidden">
        <div className="w-full px-4 md:px-6">

          {/* Opener */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-16 lg:mb-24">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              <p className="text-xs uppercase tracking-[0.35em] mb-8" style={{ color: IP_MAGENTA }}>
                {t.characterLabel}
              </p>
              <h2
                className="text-5xl lg:text-7xl text-foreground tracking-tight leading-[1.0] max-w-5xl mb-10"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.03em' }}
              >
                {t.characterTitleLine1}
                <br />
                <span style={{ color: IP_MAGENTA, fontFamily: 'var(--font-accent)' }}>{t.characterTitleLine2}</span>
              </h2>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-3xl">
                {t.characterBody}
              </p>
            </motion.div>
          </div>

          {/* The mark - hero moment on magenta */}
          <motion.div
            className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-6 lg:mb-8"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.0, ease: EASE }}
          >
            <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2">
              <div
                className="rounded-2xl overflow-hidden flex items-center justify-center py-24 lg:py-36"
                style={{ backgroundColor: IP_MAGENTA }}
              >
                <img
                  src={logoIconWhite}
                  alt="Infinity Pets cat mark"
                  className="w-[55%] max-w-[460px] h-auto select-none"
                  draggable={false}
                  style={{ filter: 'drop-shadow(0 12px 50px rgba(0,0,0,0.18))' }}
                />
              </div>
            </div>
          </motion.div>

          {/* Lineup full-bleed */}
          <motion.div
            className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-24 lg:mb-32"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.0, ease: EASE }}
          >
            <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2">
              <div className="rounded-2xl overflow-hidden">
                <img src={lineupImg} alt="Infinity Pets full range with the magenta mark" className="w-full h-auto select-none" draggable={false} loading="lazy" />
              </div>
              <p className="text-xs uppercase tracking-[0.25em] mt-5 text-muted-foreground">
                {t.lineupCaption}
              </p>
            </div>
          </motion.div>

          {/* Color system */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-10 lg:mb-14">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              <p className="text-xs uppercase tracking-[0.3em] mb-6" style={{ color: IP_MAGENTA }}>
                {t.colorSystemLabel}
              </p>
              <h3
                className="text-3xl lg:text-5xl text-foreground tracking-tight leading-tight max-w-3xl"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.02em' }}
              >
                {t.colorSystemTitle}
              </h3>
            </motion.div>
          </div>

          <motion.div
            className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
                {colorSystem.map((c) => (
                  <motion.div key={c.name} variants={fadeUp}>
                    <div
                      className="aspect-square rounded-xl mb-4"
                      style={{ backgroundColor: c.hex, border: '1px solid rgba(22,16,26,0.06)' }}
                    />
                    <p className="text-sm text-foreground" style={{ fontFamily: 'var(--font-interface)', fontWeight: 'var(--font-weight-medium)' }}>{c.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{c.role}</p>
                    <p className="text-[11px] uppercase tracking-wider text-muted-foreground mt-1">{c.hex}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 02 - THE RANGE                                        */}
      {/* ============================================================ */}
      <section className="py-24 lg:py-40 border-t border-border overflow-hidden" style={{ backgroundColor: isDark ? IP_INK : 'var(--background)' }}>
        <div className="w-full px-4 md:px-6">

          {/* Opener */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-16 lg:mb-24">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              <p className="text-xs uppercase tracking-[0.35em] mb-8" style={{ color: IP_MAGENTA }}>
                {t.rangeLabel}
              </p>
              <h2
                className="text-5xl lg:text-7xl tracking-tight leading-[1.0] max-w-5xl mb-10"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.03em', color: isDark ? '#FFFFFF' : 'var(--foreground)' }}
              >
                {t.rangeTitleLine1}
                <span style={{ color: IP_MAGENTA, fontFamily: 'var(--font-accent)' }}>{t.rangeTitleLine2}</span>
              </h2>
              <p className="text-lg lg:text-xl leading-relaxed max-w-3xl" style={{ color: isDark ? 'rgba(255,255,255,0.65)' : 'var(--muted-foreground)' }}>
                {t.rangeBody}
              </p>
            </motion.div>
          </div>

          {/* Five flavors grid */}
          <motion.div
            className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={stagger}
          >
            <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                {flavors.map((f) => (
                  <motion.div key={f.name} variants={fadeUp} className="group">
                    <div className="rounded-2xl overflow-hidden mb-5" style={{ backgroundColor: '#000' }}>
                      <img
                        src={f.img}
                        alt={`Infinity Pets ${f.name} cat litter`}
                        className="w-full h-auto select-none aspect-[4/3] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        draggable={false}
                        loading="lazy"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="w-4 h-4 rounded-full flex-shrink-0" style={{ backgroundColor: f.hex }} />
                      <h4 className="text-xl lg:text-2xl tracking-tight" style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', color: isDark ? '#FFFFFF' : 'var(--foreground)' }}>
                        {f.name}
                      </h4>
                    </div>
                    <p className="text-sm mt-1.5 pl-7" style={{ color: isDark ? 'rgba(255,255,255,0.5)' : 'var(--muted-foreground)' }}>{f.color}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* THE PRINT - macro texture                                     */}
      {/* ============================================================ */}
      <section className="bg-background py-24 lg:py-40 overflow-hidden">
        <div className="w-full px-4 md:px-6">

          {/* Opener */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-12 lg:mb-16">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              <p className="text-xs uppercase tracking-[0.3em] mb-6" style={{ color: IP_MAGENTA }}>
                {t.printLabel}
              </p>
              <h3
                className="text-3xl lg:text-5xl text-foreground tracking-tight leading-tight max-w-4xl mb-6"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.02em' }}
              >
                {t.printTitle}
              </h3>
              <p className="text-base lg:text-lg text-muted-foreground leading-relaxed max-w-3xl">
                {t.printBody}
              </p>
            </motion.div>
          </div>

          {/* Macro grid - 4 close-ups, unified gaps */}
          <motion.div
            className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={stagger}
          >
            <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                {macros.map((m) => (
                  <motion.div key={m.label} variants={fadeUp}>
                    <div className="rounded-xl overflow-hidden">
                      <img
                        src={m.img}
                        alt={`${m.label} packaging texture detail`}
                        className="w-full h-auto select-none aspect-[3/4] object-cover"
                        draggable={false}
                        loading="lazy"
                      />
                    </div>
                    <p className="text-[11px] uppercase tracking-[0.25em] mt-3 text-muted-foreground">{m.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 03 - IN CONTEXT (unified gallery + lightbox)         */}
      {/* ============================================================ */}
      <section className="bg-card py-24 lg:py-40 border-t border-border overflow-hidden">
        <div className="w-full px-4 md:px-6">

          {/* Opener */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-12 lg:mb-16">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              <p className="text-xs uppercase tracking-[0.35em] mb-6" style={{ color: IP_MAGENTA }}>
                {t.contextLabel}
              </p>
              <h2
                className="text-5xl lg:text-7xl text-foreground tracking-tight leading-[1.0] max-w-4xl"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.03em' }}
              >
                {t.contextTitle}
              </h2>
            </motion.div>
          </div>

          {/* Unified gallery */}
          <motion.div
            className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={stagger}
          >
            <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2">
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                {galleryImages.map((img, i) => (
                  <motion.button
                    key={img.src}
                    variants={fadeUp}
                    onClick={() => openLightbox(i)}
                    className="group relative rounded-xl overflow-hidden cursor-pointer block w-full"
                    aria-label={`Open image ${i + 1}`}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full select-none aspect-[4/3] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      draggable={false}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ backgroundColor: 'rgba(242,6,117,0.12)' }} />
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* OUTCOME                                                       */}
      {/* ============================================================ */}
      <section className="bg-background py-24 lg:py-32 border-t border-border">
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-10 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              <p className="text-xs uppercase tracking-[0.35em] mb-6" style={{ color: IP_MAGENTA }}>
                {t.outcomeLabel}
              </p>
              <h3
                className="text-3xl lg:text-5xl text-foreground tracking-tight leading-tight mb-8 max-w-3xl"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)' }}
              >
                {t.outcomeTitle}
              </h3>
              <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                {t.outcomeBody}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* NEXT PROJECT */}
      <NextProject next="braind" />

      {/* LIGHTBOX */}
      <Lightbox
        images={galleryImages}
        currentIndex={lightboxIndex}
        onClose={closeLightbox}
        onPrev={prevImage}
        onNext={nextImage}
      />
    </div>
  );
}
