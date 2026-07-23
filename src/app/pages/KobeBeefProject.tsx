import { useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { PrimaryButton } from '../components/PrimaryButton';
import { Lightbox } from '../components/Lightbox';
import { NextProject } from '../components/NextProject';
import { useLang } from '../components/LangProvider';
import { useTheme } from '../components/ThemeProvider';
import enContent from '../data/projects/kobe-beef/en';
import heContent from '../data/projects/kobe-beef/he';

// Campaign / atmosphere
import heroConcept from '../../assets/projects/kobe-beef/campaign/hero-concept.jpg';
import lifestyleBoard from '../../assets/projects/kobe-beef/campaign/lifestyle-meat-board.jpg';

// Brand logos - official lockups
import logoMain from '../../assets/projects/kobe-beef/brand/logo-main.png';
import logoIcon from '../../assets/projects/kobe-beef/brand/logo-icon.png';
import logoWordmark from '../../assets/projects/kobe-beef/brand/logo-wordmark.png';

// Products / applications
import trayChicken from '../../assets/projects/kobe-beef/products/tray-chicken.jpg';
import trayBeef from '../../assets/projects/kobe-beef/products/tray-beef.jpg';
import apron from '../../assets/projects/kobe-beef/products/apron.jpg';
import businessCards from '../../assets/projects/kobe-beef/products/business-cards.jpg';
import restaurantWindow from '../../assets/projects/kobe-beef/products/restaurant-window.jpg';
import instagramStories from '../../assets/projects/kobe-beef/products/instagram-stories.jpg';
import storefrontSign from '../../assets/projects/kobe-beef/products/storefront-sign.jpg';
import stickerRound from '../../assets/projects/kobe-beef/products/sticker-round.jpg';
import truck from '../../assets/projects/kobe-beef/products/truck.jpg';
import shippingBox from '../../assets/projects/kobe-beef/products/shipping-box.jpg';
import { BackToWork } from '../components/BackToWork';

// Brand colors - from original case study
const KOBE_RED = '#EF4243';   // Angry Flamingo
const KOBE_CREAM = '#FEE3C5'; // Bisque
const KOBE_BLACK = '#212121'; // Lead

const galleryImages = [
  { src: trayBeef, alt: 'KOBE-BEEF - Angus Steak Premium Packaging' },
  { src: trayChicken, alt: 'KOBE-BEEF - Chicken Breast Premium Packaging' },
  { src: shippingBox, alt: 'KOBE-BEEF - Grass Fed Beef Shipping Box' },
  { src: stickerRound, alt: 'KOBE-BEEF - Circular Brand Sticker' },
  { src: businessCards, alt: 'KOBE-BEEF - Business Card System' },
  { src: apron, alt: 'KOBE-BEEF - Branded Butcher Apron' },
  { src: restaurantWindow, alt: 'KOBE-BEEF - Glass Window Branding' },
  { src: storefrontSign, alt: 'KOBE-BEEF - Hanging Storefront Sign' },
  { src: truck, alt: 'KOBE-BEEF - Delivery Truck Branding' },
  { src: instagramStories, alt: 'KOBE-BEEF - Instagram Stories Campaign' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] } }
};

export function KobeBeefProject() {
  const { lang } = useLang();
  const t = lang === 'he' ? heContent : enContent;
  const tags = t.tags;
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (i: number) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () => setLightboxIndex(i => i === null ? null : (i - 1 + galleryImages.length) % galleryImages.length);
  const nextImage = () => setLightboxIndex(i => i === null ? null : (i + 1) % galleryImages.length);

  return (
    <div className="bg-background">

      {/* ============================================================ */}
      {/* HERO - cinematic dark, engraved bull as backdrop              */}
      {/* ============================================================ */}
      <section className="relative min-h-[90vh] lg:min-h-[100vh] flex items-end overflow-hidden" style={{ backgroundColor: KOBE_BLACK }}>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${heroConcept})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 0%, rgba(33,33,33,0.4) 70%, rgba(33,33,33,0.85) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-1/2"
          style={{
            background: 'linear-gradient(180deg, transparent 0%, rgba(33,33,33,0.6) 60%, rgba(33,33,33,0.9) 100%)',
          }}
        />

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
              <BackToWork color={KOBE_CREAM} className="mb-12" />

              <motion.div
                variants={fadeUp}
                className="flex items-center gap-3 mb-6"
              >
                <img src={logoIcon} alt="" className="h-7 w-auto select-none" draggable={false} />
                <p
                  className="text-xs uppercase tracking-[0.3em]"
                  style={{ color: KOBE_CREAM, opacity: 0.8 }}
                >
                  {t.heroEyebrow}
                </p>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="mb-8"
              >
                <img
                  src={logoWordmark}
                  alt="KOBE-BEEF"
                  className="w-full max-w-[600px] md:max-w-[800px] lg:max-w-[1100px] h-auto select-none"
                  draggable={false}
                />
              </motion.div>

              <motion.p
                variants={fadeUp}
                className="text-xl lg:text-2xl max-w-2xl mb-10 leading-relaxed"
                style={{
                  color: KOBE_CREAM,
                  opacity: 0.9,
                  fontFamily: 'var(--font-interface)',
                  fontWeight: 'var(--font-weight-normal)',
                }}
              >
                {t.heroTagline}
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
                {tags.map(tag => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-3 py-1.5 text-xs tracking-wide rounded-full border backdrop-blur-sm"
                    style={{
                      borderColor: `${KOBE_CREAM}40`,
                      color: KOBE_CREAM,
                      backgroundColor: 'rgba(33,33,33,0.4)',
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

      {/* ============================================================ */}
      {/* OVERVIEW                                                     */}
      {/* ============================================================ */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-6 lg:gap-3">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-8 lg:col-start-2 mb-16 lg:mb-0"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
            >
              <h2 className="text-4xl text-foreground mb-8 tracking-tight">{t.overviewTitle}</h2>
              <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed mb-6">
                {t.overviewBody1}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t.overviewBody2}
              </p>
            </motion.div>

            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-11"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
            >
              <div className="flex flex-col gap-6">
                <div>
                  <h4 className="text-foreground mb-2 text-xs uppercase tracking-wider" style={{ fontFamily: 'var(--font-interface)', fontWeight: 'var(--font-weight-bold)' }}>{t.roleLabel}</h4>
                  <p className="text-muted-foreground">{t.roleValue}</p>
                </div>
                <div>
                  <h4 className="text-foreground mb-2 text-xs uppercase tracking-wider" style={{ fontFamily: 'var(--font-interface)', fontWeight: 'var(--font-weight-bold)' }}>{t.yearLabel}</h4>
                  <p className="text-muted-foreground">{t.yearValue}</p>
                </div>
                <div>
                  <h4 className="text-foreground mb-2 text-xs uppercase tracking-wider" style={{ fontFamily: 'var(--font-interface)', fontWeight: 'var(--font-weight-bold)' }}>{t.industryLabel}</h4>
                  <p className="text-muted-foreground">{t.industryValue}</p>
                </div>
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
      <section className="py-24 lg:py-32" style={{ backgroundColor: isDark ? '#212121' : 'var(--background)' }}>
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">

            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2 mb-16 lg:mb-20"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-[10px] uppercase tracking-[0.3em] mb-5" style={{ color: isDark ? 'rgba(239,66,67,0.65)' : '#EF4243' }}>{t.discoveryLabel}</p>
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
                    <div className="border-t pt-6" style={{ borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'var(--border)' }}>
                      <p
                        className="text-5xl lg:text-6xl mb-3 leading-none"
                        style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', color: '#EF4243' }}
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
      {/* SECTION 01 - THE NAME                                        */}
      {/* ============================================================ */}
      <section className="relative border-t border-border py-32 lg:py-40 overflow-hidden" style={{ backgroundColor: isDark ? KOBE_BLACK : 'var(--background)' }}>
        {/* Engraved bull texture as soft background */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${heroConcept})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: isDark ? 0.25 : 0.08,
          }}
        />
        <div className="absolute inset-0" style={{
          background: isDark
            ? `linear-gradient(180deg, ${KOBE_BLACK}AA 0%, ${KOBE_BLACK}DD 50%, ${KOBE_BLACK}AA 100%)`
            : 'linear-gradient(180deg, rgba(249,249,249,0.9) 0%, rgba(249,249,249,0.96) 50%, rgba(249,249,249,0.9) 100%)',
        }} />

        <div className="relative z-10 w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-6 lg:gap-12 items-start">
            {/* Left - narrative text */}
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-8 lg:col-start-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-xs uppercase tracking-[0.3em] mb-8" style={{ color: KOBE_RED }}>
                {t.nameLabel}
              </p>

              <h2
                className="text-4xl lg:text-6xl tracking-tight mb-10 leading-[1.05]"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 'var(--font-weight-medium)',
                  color: isDark ? KOBE_CREAM : 'var(--foreground)',
                }}
              >
                {t.nameTitleLine1}
                <br />
                <span style={{ color: KOBE_RED }}>{t.nameTitleLine2}</span>
              </h2>

              <div className="space-y-6 text-lg leading-relaxed" style={{ color: isDark ? `${KOBE_CREAM}E0` : 'var(--foreground)' }}>
                <p>
                  {t.nameBody1}
                </p>
                <p>
                  {t.nameBody2}
                </p>
                <p>
                  {t.nameBody3}
                </p>
              </div>
            </motion.div>

            {/* Right - Official KOBE-BEEF lockup */}
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-11 lg:sticky lg:top-32"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="flex items-center justify-center">
                <img
                  src={logoMain}
                  alt="KOBE-BEEF official logo lockup with engraved Angus bull, wordmark, and Since 2023"
                  className="w-full max-w-[420px] h-auto select-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>

          {/* Mission / Vision / Values / Audience grid */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-6 lg:gap-8 mt-24 lg:mt-32">
            {/* Mission */}
            <motion.div
              className="col-span-4 md:col-span-4 lg:col-span-6 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="border-t pt-6" style={{ borderColor: isDark ? `${KOBE_CREAM}30` : 'var(--border)' }}>
                <p className="text-xs uppercase tracking-[0.25em] mb-4" style={{ color: KOBE_RED }}>{t.missionLabel}</p>
                <p
                  className="text-2xl lg:text-3xl leading-tight"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 'var(--font-weight-medium)',
                    color: isDark ? KOBE_CREAM : 'var(--foreground)',
                  }}
                >
                  {t.missionTitle}
                </p>
              </div>
            </motion.div>

            {/* Vision */}
            <motion.div
              className="col-span-4 md:col-span-4 lg:col-span-6 lg:col-start-10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="border-t pt-6" style={{ borderColor: isDark ? `${KOBE_CREAM}30` : 'var(--border)' }}>
                <p className="text-xs uppercase tracking-[0.25em] mb-4" style={{ color: KOBE_RED }}>{t.visionLabel}</p>
                <p
                  className="text-2xl lg:text-3xl leading-tight"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 'var(--font-weight-medium)',
                    color: isDark ? KOBE_CREAM : 'var(--foreground)',
                  }}
                >
                  {t.visionTitle}
                </p>
              </div>
            </motion.div>

            {/* Core Values */}
            <motion.div
              className="col-span-4 md:col-span-4 lg:col-span-6 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="border-t pt-6" style={{ borderColor: isDark ? `${KOBE_CREAM}30` : 'var(--border)' }}>
                <p className="text-xs uppercase tracking-[0.25em] mb-4" style={{ color: KOBE_RED }}>{t.coreValuesLabel}</p>
                <ul className="space-y-2 text-lg" style={{ color: isDark ? `${KOBE_CREAM}DD` : 'var(--foreground)' }}>
                  {t.coreValues.map((value) => (
                    <li key={value}>- {value}</li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Audience */}
            <motion.div
              className="col-span-4 md:col-span-4 lg:col-span-6 lg:col-start-10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="border-t pt-6" style={{ borderColor: isDark ? `${KOBE_CREAM}30` : 'var(--border)' }}>
                <p className="text-xs uppercase tracking-[0.25em] mb-4" style={{ color: KOBE_RED }}>{t.audienceLabel}</p>
                <p className="text-lg leading-relaxed mb-3" style={{ color: isDark ? KOBE_CREAM : 'var(--foreground)' }}>
                  {t.audienceBody}
                </p>
                <p className="text-base" style={{ color: isDark ? `${KOBE_CREAM}99` : 'var(--muted-foreground)', fontStyle: 'italic' }}>
                  {t.audienceNote}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 02 - THE LOGO                                        */}
      {/* ============================================================ */}
      <section className="border-t border-border py-32 lg:py-40" style={{ backgroundColor: 'var(--card)' }}>
        <div className="w-full px-4 md:px-6">

          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-20 lg:mb-28">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-xs uppercase tracking-[0.25em] mb-12" style={{ color: KOBE_RED }}>
                {t.logoLabel}
              </p>

              <h2
                className="text-5xl lg:text-7xl text-foreground tracking-tight mb-10 leading-[1.05] max-w-5xl"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)' }}
              >
                {t.logoTitleLine1}
                <br />
                <span style={{ color: KOBE_RED }}>{t.logoTitleLine2}</span>
              </h2>
            </motion.div>
          </div>

          {/* Industry context narrative */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-6 lg:gap-12 mb-24 lg:mb-32">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-2"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-xs uppercase tracking-[0.2em] mb-4 text-muted-foreground">{t.logoContextLabel}</p>
              <p
                className="text-2xl lg:text-3xl text-foreground leading-[1.4] mb-8"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 'var(--font-weight-medium)',
                }}
              >
                {t.logoContextTitle}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                {t.logoContextBody1}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t.logoContextBody2}
              </p>
            </motion.div>

            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-10"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="aspect-[4/5] rounded-lg overflow-hidden" style={{ backgroundColor: KOBE_BLACK }}>
                <img
                  src={apron}
                  alt="KOBE-BEEF - Apron showing the engraved bull"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <p className="text-xs uppercase tracking-widest mt-4 text-muted-foreground">
                {t.logoSurfaceCaption}
              </p>
            </motion.div>
          </div>

          {/* Logo Transformation - Angus Cow → Engraved Emblem */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-6 lg:gap-12 mb-12 items-center">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-xs uppercase tracking-[0.25em] mb-6" style={{ color: KOBE_RED }}>
                {t.logoMarkLabel}
              </p>
              <h3
                className="text-3xl lg:text-4xl text-foreground tracking-tight max-w-3xl leading-tight mb-6"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)' }}
              >
                {t.logoMarkTitle}
              </h3>
              <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
                {t.logoMarkBody}
              </p>
            </motion.div>

            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-10"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="aspect-square rounded-lg overflow-hidden flex items-center justify-center p-10 lg:p-14" style={{ backgroundColor: KOBE_BLACK }}>
                <img
                  src={logoIcon}
                  alt="KOBE-BEEF Angus bull emblem - engraved icon mark"
                  className="w-full h-full object-contain select-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
              <p className="text-xs uppercase tracking-widest mt-4 text-muted-foreground">
                {t.logoIconCaption}
              </p>
            </motion.div>
          </div>

          {/* Wordmark explanation */}
          <motion.div
            className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-6 lg:gap-12 mb-24 lg:mb-32 items-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="col-span-4 md:col-span-4 lg:col-span-7 lg:col-start-2">
              <p className="text-xs uppercase tracking-[0.25em] mb-4" style={{ color: KOBE_RED }}>
                {t.wordmarkLabel}
              </p>
              <h3
                className="text-3xl lg:text-4xl text-foreground tracking-tight mb-6 leading-tight"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)' }}
              >
                {t.wordmarkTitle}
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                {t.wordmarkBody1}
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                {t.wordmarkBody2}
              </p>
            </div>

            <div className="col-span-4 md:col-span-4 lg:col-span-6 lg:col-start-10">
              <div className="rounded-lg overflow-hidden p-10 lg:p-16 flex flex-col items-center justify-center" style={{ backgroundColor: KOBE_BLACK, aspectRatio: '4/5' }}>
                <img
                  src={logoMain}
                  alt="KOBE-BEEF complete logo lockup - bull, wordmark and Since 2023"
                  className="w-full h-full object-contain select-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 03 - DESIGN DECISIONS                                */}
      {/* ============================================================ */}
      <section className="border-t border-border py-32 lg:py-40 bg-background">
        <div className="w-full px-4 md:px-6">

          {/* Opening */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-20 lg:mb-24">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-xs uppercase tracking-[0.25em] mb-12" style={{ color: KOBE_RED }}>
                {t.decisionsLabel}
              </p>

              <h2
                className="text-5xl lg:text-7xl text-foreground tracking-tight mb-10 leading-[1.05] max-w-5xl"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)' }}
              >
                {t.decisionsTitleLine1}
                <br />
                <span style={{ color: KOBE_RED }}>{t.decisionsTitleLine2}</span>
              </h2>

              <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl leading-relaxed">
                {t.decisionsIntro}
              </p>
            </motion.div>
          </div>

          {/* The Ribeye Reference - split layout */}
          <motion.div
            className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-6 lg:gap-12 mb-20 lg:mb-24 items-start"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="col-span-4 md:col-span-4 lg:col-span-7 lg:col-start-2">
              <p className="text-xs uppercase tracking-[0.25em] mb-4" style={{ color: KOBE_RED }}>
                {t.ribeyeLabel}
              </p>
              <h3
                className="text-3xl lg:text-4xl text-foreground tracking-tight mb-6 leading-tight"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)' }}
              >
                {t.ribeyeTitle}
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                {t.ribeyeBody1}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t.ribeyeBody2}
              </p>
            </div>

            <div className="col-span-4 md:col-span-4 lg:col-span-6 lg:col-start-10">
              <div className="rounded-lg overflow-hidden border" style={{ borderColor: 'var(--neutral-20)' }}>
                <img
                  src={lifestyleBoard}
                  alt="A ribeye - reference for the marble effect"
                  className="w-full h-auto object-cover aspect-[4/3]"
                  loading="lazy"
                />
              </div>
              <p className="text-xs uppercase tracking-widest mt-4 text-muted-foreground text-center">
                {t.ribeyeCaption}
              </p>
            </div>
          </motion.div>

          {/* The Marble Effect Process - 3 stages with arrows */}
          <motion.div
            className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-20 lg:mb-24"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2">
              <div className="rounded-lg p-8 lg:p-16" style={{ backgroundColor: KOBE_BLACK }}>
                <p className="text-xs uppercase tracking-[0.25em] mb-3" style={{ color: KOBE_RED }}>{t.marbleLabel}</p>
                <h4
                  className="text-2xl lg:text-3xl mb-3 leading-tight"
                  style={{ color: KOBE_CREAM, fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)' }}
                >
                  {t.marbleTitle}
                </h4>
                <p className="text-base lg:text-lg max-w-3xl mb-12 leading-relaxed" style={{ color: KOBE_CREAM, opacity: 0.75 }}>
                  {t.marbleBody}
                </p>

                {/* 3-step process with arrows */}
                <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-6 md:gap-4 items-center">
                  {/* Step 1 - Raw meat photo */}
                  <div className="flex flex-col items-center">
                    <div className="aspect-square w-full max-w-[200px] rounded-full overflow-hidden border-2" style={{ borderColor: `${KOBE_CREAM}30` }}>
                      <img src={lifestyleBoard} alt="Step 1: Raw meat photo" className="w-full h-full object-cover" loading="lazy" style={{ objectPosition: 'center 30%' }} />
                    </div>
                    <p className="text-xs uppercase tracking-[0.2em] mt-5 text-center" style={{ color: KOBE_CREAM, opacity: 0.6 }}>{t.marbleStep1Label}</p>
                    <p className="text-sm mt-1 text-center" style={{ color: KOBE_CREAM, opacity: 0.9 }}>{t.marbleStep1Title}</p>
                  </div>

                  {/* Arrow */}
                  <div className="hidden md:flex items-center justify-center" style={{ color: KOBE_RED }}>
                    <svg width="40" height="20" viewBox="0 0 40 20" fill="none">
                      <path d="M0 10 L32 10 M22 2 L32 10 L22 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>

                  {/* Step 2 - Halftone engraving */}
                  <div className="flex flex-col items-center">
                    <div className="aspect-square w-full max-w-[200px] rounded-full overflow-hidden" style={{ backgroundColor: KOBE_RED }}>
                      <img src={heroConcept} alt="Step 2: Halftone engraving" className="w-full h-full object-cover" loading="lazy" />
                    </div>
                    <p className="text-xs uppercase tracking-[0.2em] mt-5 text-center" style={{ color: KOBE_CREAM, opacity: 0.6 }}>{t.marbleStep2Label}</p>
                    <p className="text-sm mt-1 text-center" style={{ color: KOBE_CREAM, opacity: 0.9 }}>{t.marbleStep2Title}</p>
                  </div>

                  {/* Arrow */}
                  <div className="hidden md:flex items-center justify-center" style={{ color: KOBE_RED }}>
                    <svg width="40" height="20" viewBox="0 0 40 20" fill="none">
                      <path d="M0 10 L32 10 M22 2 L32 10 L22 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>

                  {/* Step 3 - Brand pattern */}
                  <div className="flex flex-col items-center">
                    <div className="aspect-square w-full max-w-[200px] rounded-full overflow-hidden flex items-center justify-center p-6" style={{ backgroundColor: KOBE_CREAM }}>
                      <img src={logoIcon} alt="Step 3: Final brand pattern - the engraved Angus emblem" className="w-full h-full object-contain" loading="lazy" />
                    </div>
                    <p className="text-xs uppercase tracking-[0.2em] mt-5 text-center" style={{ color: KOBE_CREAM, opacity: 0.6 }}>{t.marbleStep3Label}</p>
                    <p className="text-sm mt-1 text-center" style={{ color: KOBE_CREAM, opacity: 0.9 }}>{t.marbleStep3Title}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Color decision - Red & Beige (text top-aligned with first color block) */}
          <motion.div
            className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-6 lg:gap-12 items-start"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="col-span-4 md:col-span-4 lg:col-span-7 lg:col-start-2">
              <p className="text-xs uppercase tracking-[0.25em] mb-4" style={{ color: KOBE_RED }}>
                {t.colorLabel}
              </p>
              <h3
                className="text-3xl lg:text-4xl text-foreground tracking-tight mb-6 leading-tight"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)' }}
              >
                {t.colorTitle}
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                {t.colorBody1}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t.colorBody2}
              </p>
            </div>

            <div className="col-span-4 md:col-span-4 lg:col-span-6 lg:col-start-10">
              <div className="space-y-3">
                {/* Red swatch */}
                <div className="rounded-lg p-6 flex justify-between items-end" style={{ backgroundColor: KOBE_RED, aspectRatio: '5/2' }}>
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] mb-1" style={{ color: KOBE_CREAM, opacity: 0.9, fontFamily: 'var(--font-interface)' }}>{t.colorSwatches[0].categoryLabel}</p>
                    <p className="text-2xl" style={{ color: KOBE_CREAM, fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)' }}>{t.colorSwatches[0].colorName}</p>
                  </div>
                  <p className="text-sm tracking-widest" style={{ color: KOBE_CREAM, fontFamily: 'var(--font-interface)' }}>#EF4243</p>
                </div>

                {/* Black swatch */}
                <div className="rounded-lg p-6 flex justify-between items-end" style={{ backgroundColor: KOBE_BLACK, aspectRatio: '5/2' }}>
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] mb-1" style={{ color: KOBE_CREAM, opacity: 0.9, fontFamily: 'var(--font-interface)' }}>{t.colorSwatches[1].categoryLabel}</p>
                    <p className="text-2xl" style={{ color: KOBE_CREAM, fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)' }}>{t.colorSwatches[1].colorName}</p>
                  </div>
                  <p className="text-sm tracking-widest" style={{ color: KOBE_CREAM, fontFamily: 'var(--font-interface)' }}>#212121</p>
                </div>

                {/* Cream swatch */}
                <div className="rounded-lg p-6 flex justify-between items-end border" style={{ backgroundColor: KOBE_CREAM, aspectRatio: '5/2', borderColor: 'var(--neutral-20)' }}>
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] mb-1" style={{ color: KOBE_BLACK, opacity: 0.7, fontFamily: 'var(--font-interface)' }}>{t.colorSwatches[2].categoryLabel}</p>
                    <p className="text-2xl" style={{ color: KOBE_BLACK, fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)' }}>{t.colorSwatches[2].colorName}</p>
                  </div>
                  <p className="text-sm tracking-widest" style={{ color: KOBE_BLACK, fontFamily: 'var(--font-interface)' }}>#FEE3C5</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 04 - TYPOGRAPHY                                      */}
      {/* ============================================================ */}
      <section className="border-t border-border py-32 lg:py-40" style={{ backgroundColor: isDark ? KOBE_BLACK : 'var(--background)' }}>
        <div className="w-full px-4 md:px-6">

          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-20 lg:mb-28">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-xs uppercase tracking-[0.25em] mb-12" style={{ color: KOBE_RED }}>
                {t.typographyLabel}
              </p>

              <h2
                className="text-5xl lg:text-7xl tracking-tight mb-10 leading-[1.05] max-w-5xl"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', color: isDark ? KOBE_CREAM : 'var(--foreground)' }}
              >
                {t.typographyTitleLine1}
                <br />
                <span style={{ color: KOBE_RED }}>{t.typographyTitleLine2}</span>
              </h2>

              <p className="text-lg lg:text-xl max-w-3xl leading-relaxed" style={{ color: isDark ? KOBE_CREAM : 'var(--muted-foreground)', opacity: isDark ? 0.8 : 1 }}>
                {t.typographyIntro}
              </p>
            </motion.div>
          </div>

          {/* Two typeface cards - cleaner layout with more breathing room */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-6 lg:gap-8">
            {/* Primary - Futura Condensed */}
            <motion.div
              className="col-span-4 md:col-span-4 lg:col-span-7 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="rounded-lg p-10 lg:p-14 h-full flex flex-col" style={{ backgroundColor: KOBE_RED }}>
                {/* Label */}
                <p className="text-xs uppercase tracking-[0.3em] mb-10" style={{ color: KOBE_CREAM, opacity: 0.85, fontFamily: 'var(--font-interface)' }}>
                  {t.primaryTypefaceLabel}
                </p>

                {/* Typeface name as showcase */}
                <p
                  className="text-6xl lg:text-7xl leading-[0.9] mb-3"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 'var(--font-weight-medium)',
                    color: KOBE_CREAM,
                    letterSpacing: '-0.02em',
                  }}
                >
                  Futura
                </p>
                <p
                  className="text-3xl lg:text-4xl leading-tight mb-12"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 'var(--font-weight-normal)',
                    color: KOBE_CREAM,
                    opacity: 0.7,
                    letterSpacing: '-0.01em',
                  }}
                >
                  Condensed Extrabold
                </p>

                {/* Description */}
                <p className="text-base lg:text-lg leading-relaxed max-w-md" style={{ color: KOBE_CREAM, opacity: 0.85 }}>
                  {t.primaryTypefaceBody}
                </p>
              </div>
            </motion.div>

            {/* Secondary - Rockwell */}
            <motion.div
              className="col-span-4 md:col-span-4 lg:col-span-7 lg:col-start-9"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="rounded-lg p-10 lg:p-14 h-full flex flex-col" style={{ backgroundColor: KOBE_CREAM }}>
                {/* Label */}
                <p className="text-xs uppercase tracking-[0.3em] mb-10" style={{ color: KOBE_BLACK, opacity: 0.55, fontFamily: 'var(--font-interface)' }}>
                  {t.secondaryTypefaceLabel}
                </p>

                {/* Typeface name as showcase - matching size to Futura */}
                <p
                  className="text-6xl lg:text-7xl leading-[0.9] mb-3"
                  style={{
                    fontFamily: 'Rockwell, "Rockwell Std", "Roboto Slab", Georgia, serif',
                    fontWeight: 700,
                    color: KOBE_BLACK,
                    letterSpacing: '-0.01em',
                  }}
                >
                  Rockwell
                </p>
                <p
                  className="text-3xl lg:text-4xl leading-tight mb-12"
                  style={{
                    fontFamily: 'Rockwell, "Rockwell Std", "Roboto Slab", Georgia, serif',
                    fontWeight: 400,
                    color: KOBE_BLACK,
                    opacity: 0.55,
                    letterSpacing: '-0.005em',
                  }}
                >
                  Bold &amp; Regular
                </p>

                {/* Description */}
                <p className="text-base lg:text-lg leading-relaxed max-w-md" style={{ color: KOBE_BLACK, opacity: 0.75 }}>
                  {t.secondaryTypefaceBody}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 05 - IN CONTEXT (Applications gallery)               */}
      {/* ============================================================ */}
      <section className="bg-background border-t border-border py-24 lg:py-32">
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-16">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
            >
              <p className="text-xs uppercase tracking-widest mb-4" style={{ color: KOBE_RED }}>{t.contextLabel}</p>
              <h2
                className="text-4xl lg:text-5xl text-foreground tracking-tight mb-4 leading-tight"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)' }}
              >
                {t.contextTitle}
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                {t.contextBody}
              </p>
            </motion.div>
          </div>

          {/* Row 1 - Two packaging trays (equal) */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-4 lg:gap-6 mb-4 lg:mb-6">
            <motion.button
              onClick={() => openLightbox(0)}
              className="col-span-4 md:col-span-4 lg:col-span-7 lg:col-start-2 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-[4/3] rounded-lg overflow-hidden border" style={{ borderColor: 'var(--neutral-20)', backgroundColor: KOBE_BLACK }}>
                <img src={trayBeef} alt={galleryImages[0].alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>

            <motion.button
              onClick={() => openLightbox(1)}
              className="col-span-4 md:col-span-4 lg:col-span-7 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-[4/3] rounded-lg overflow-hidden border" style={{ borderColor: 'var(--neutral-20)', backgroundColor: KOBE_BLACK }}>
                <img src={trayChicken} alt={galleryImages[1].alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>
          </div>

          {/* Row 2 - Box + sticker + business cards (3 equal columns, consistent aspect) */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-4 lg:gap-6 mb-4 lg:mb-6">
            <motion.button
              onClick={() => openLightbox(2)}
              className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-2 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-[4/3] rounded-lg overflow-hidden border" style={{ borderColor: 'var(--neutral-20)', backgroundColor: KOBE_BLACK }}>
                <img src={shippingBox} alt={galleryImages[2].alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>

            <motion.button
              onClick={() => openLightbox(3)}
              className="col-span-4 md:col-span-4 lg:col-span-4 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-[4/3] rounded-lg overflow-hidden border" style={{ borderColor: 'var(--neutral-20)', backgroundColor: KOBE_BLACK }}>
                <img src={stickerRound} alt={galleryImages[3].alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>

            <motion.button
              onClick={() => openLightbox(4)}
              className="col-span-4 md:col-span-4 lg:col-span-5 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-[4/3] rounded-lg overflow-hidden border" style={{ borderColor: 'var(--neutral-20)' }}>
                <img src={businessCards} alt={galleryImages[4].alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>
          </div>

          {/* Row 3 - Apron (portrait, 5 cols) + Restaurant window (wider, 9 cols) */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-4 lg:gap-6 mb-4 lg:mb-6">
            <motion.button
              onClick={() => openLightbox(5)}
              className="col-span-4 md:col-span-3 lg:col-span-5 lg:col-start-2 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-[4/5] rounded-lg overflow-hidden border" style={{ borderColor: 'var(--neutral-20)', backgroundColor: KOBE_BLACK }}>
                <img src={apron} alt={galleryImages[5].alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>

            <motion.button
              onClick={() => openLightbox(6)}
              className="col-span-4 md:col-span-5 lg:col-span-9 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-[4/5] rounded-lg overflow-hidden border" style={{ borderColor: 'var(--neutral-20)' }}>
                <img src={restaurantWindow} alt={galleryImages[6].alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>
          </div>

          {/* Row 4 - Storefront sign + Truck (5 + 9, matching previous row's split for rhythm) */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-4 lg:gap-6 mb-4 lg:mb-6">
            <motion.button
              onClick={() => openLightbox(7)}
              className="col-span-4 md:col-span-3 lg:col-span-5 lg:col-start-2 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-[3/2] rounded-lg overflow-hidden border" style={{ borderColor: 'var(--neutral-20)' }}>
                <img src={storefrontSign} alt={galleryImages[7].alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>

            <motion.button
              onClick={() => openLightbox(8)}
              className="col-span-4 md:col-span-5 lg:col-span-9 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-[3/2] rounded-lg overflow-hidden border" style={{ borderColor: 'var(--neutral-20)' }}>
                <img src={truck} alt={galleryImages[8].alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>
          </div>

          {/* Row 5 - Instagram Stories full-width finisher */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-4 lg:gap-6">
            <motion.button
              onClick={() => openLightbox(9)}
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-[16/9] rounded-lg overflow-hidden border" style={{ borderColor: 'var(--neutral-20)', backgroundColor: KOBE_BLACK }}>
                <img src={instagramStories} alt={galleryImages[9].alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* ATMOSPHERE - Red engraved backdrop + logo statement          */}
      {/* ============================================================ */}
      <section className="relative w-full overflow-hidden flex items-center justify-center" style={{ backgroundColor: KOBE_RED, minHeight: '70vh' }}>
        {/* Engraved bull texture as soft, oversized backdrop */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${heroConcept})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            mixBlendMode: 'multiply',
            opacity: 0.55,
          }}
        />
        {/* Subtle red wash to unify everything */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at center, transparent 0%, ${KOBE_RED}40 70%, ${KOBE_RED}80 100%)`,
          }}
        />

        {/* Centered official lockup */}
        <motion.div
          className="relative z-10 text-center px-6 py-24 lg:py-32"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.1, ease: [0.23, 1, 0.32, 1] }}
        >
          <img
            src={logoMain}
            alt="KOBE-BEEF official logo lockup"
            className="w-full max-w-[480px] md:max-w-[600px] lg:max-w-[720px] h-auto mx-auto select-none"
            draggable={false}
            loading="lazy"
          />
        </motion.div>
      </section>

      {/* ============================================================ */}
      {/* OUTCOME                                                      */}
      {/* ============================================================ */}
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
                {t.outcomeBodyPrefix}<strong>{t.outcomeBody1}</strong>, <strong>{t.outcomeBody2}</strong>, {lang === 'he' ? 'ו' : 'and '}<strong>{t.outcomeBody3}</strong>. {t.outcomeBodySuffix}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* NEXT PROJECT */}
      <NextProject next="allygie" />

      {/* Lightbox */}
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
