import { useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { PrimaryButton } from '../components/PrimaryButton';
import { Lightbox } from '../components/Lightbox';
import { NextProject } from '../components/NextProject';
import { useLang } from '../components/LangProvider';
import { useTheme } from '../components/ThemeProvider';
import enContent from '../data/projects/lookin/en';
import heContent from '../data/projects/lookin/he';

// Hero atmosphere - bright vertical screen
import heroScreen from '../../assets/projects/lookin/campaign/hero-screen.jpg';
import directorFrame from '../../assets/projects/lookin/campaign/director-frame-inspiration.jpg';

// Brand wordmark + icon (purple variant for hero)
import lookinWordmarkPurple from '../../assets/projects/lookin/lookin-wordmark-purple.png';
import lookinIconPurple from '../../assets/projects/lookin/lookin-icon-purple.png';

// Brand visuals
import conventionScreen from '../../assets/projects/lookin/products/convention-screen.jpg';
import parkingBillboard from '../../assets/projects/lookin/products/parking-billboard.jpg';
import storefrontSign from '../../assets/projects/lookin/products/storefront-sign.jpg';
import keychain from '../../assets/projects/lookin/products/keychain.jpg';
import buildingSign from '../../assets/projects/lookin/products/building-sign.jpg';
import woodWallIcon from '../../assets/projects/lookin/products/wood-wall-icon.jpg';

// Video
import logoRender from '../../assets/projects/lookin/videos/logo-render.mp4';
import { BackToWork } from '../components/BackToWork';

// All gallery images for unified lightbox
const galleryImages = [
  { src: conventionScreen, alt: 'LOOKIN - Convention 2025 Stage Screen' },
  { src: parkingBillboard, alt: 'LOOKIN - Underground Parking Billboard Campaign' },
  { src: storefrontSign, alt: 'LOOKIN - Illuminated Storefront Sign' },
  { src: buildingSign, alt: 'LOOKIN - Building Exterior Signage' },
  { src: woodWallIcon, alt: 'LOOKIN - Wood Wall Icon Application' },
  { src: keychain, alt: 'LOOKIN - Branded Keychain Merchandise' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] } }
};

const LOOKIN_PURPLE = '#7C3AED';

export function LookinProject() {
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

      {/* CINEMATIC HERO with vertical screen atmosphere - image shifted right & enlarged */}
      <section className="relative min-h-[90vh] lg:min-h-[100vh] flex items-end overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${heroScreen})`,
            backgroundSize: 'auto 130%',
            backgroundPosition: '115% center',
            backgroundRepeat: 'no-repeat',
          }}
        />
        {/* Gradient fades from solid white on left to transparent on right - anchors text, lets image breathe */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(90deg, rgba(249,249,249,1) 0%, rgba(249,249,249,0.95) 30%, rgba(249,249,249,0.6) 55%, rgba(249,249,249,0.1) 80%, rgba(249,249,249,0) 100%)',
          }}
        />
        {/* Subtle bottom fade for tag legibility */}
        <div
          className="absolute inset-x-0 bottom-0 h-1/4"
          style={{
            background: 'linear-gradient(180deg, transparent 0%, rgba(249,249,249,0.4) 100%)',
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
              <BackToWork color="rgba(17,17,17,0.85)" className="mb-12" />

              <motion.div
                variants={fadeUp}
                className="flex items-center gap-3 mb-6"
              >
                <img src={lookinIconPurple} alt="" className="h-6 w-auto select-none" draggable={false} />
                <p
                  className="text-xs uppercase tracking-[0.25em]"
                  style={{ color: LOOKIN_PURPLE }}
                >
                  {t.heroEyebrow}
                </p>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="mb-8"
              >
                <img
                  src={lookinWordmarkPurple}
                  alt="LOOKIN"
                  className="w-full max-w-[500px] md:max-w-[700px] lg:max-w-[900px] h-auto select-none"
                  draggable={false}
                />
              </motion.div>

              <motion.p
                variants={fadeUp}
                className="text-xl lg:text-2xl max-w-2xl mb-10 leading-relaxed"
                style={{
                  color: 'rgba(17,17,17,0.85)',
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
                      borderColor: 'rgba(124,58,237,0.3)',
                      color: LOOKIN_PURPLE,
                      backgroundColor: 'rgba(255,255,255,0.7)',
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

      {/* Logo Animation Video - right below hero */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="bg-card py-12 border-y"
        style={{ borderColor: 'var(--neutral-20)' }}
      >
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2">
              <div className="aspect-video rounded-lg overflow-hidden bg-black">
                <video
                  src={logoRender}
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

      {/* Overview */}
      <section className="py-24 lg:py-32">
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
              <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed">
                {t.overviewBody}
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
      <section className="py-24 lg:py-32" style={{ backgroundColor: isDark ? '#0D0D0D' : 'var(--background)' }}>
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">

            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2 mb-16 lg:mb-20"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-[10px] uppercase tracking-[0.3em] mb-5" style={{ color: isDark ? 'rgba(124,58,237,0.7)' : LOOKIN_PURPLE }}>{t.discoveryLabel}</p>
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
                        className="text-4xl lg:text-5xl mb-3 leading-none"
                        style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', color: LOOKIN_PURPLE }}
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
      {/* SECTION 01 - Brand Decisions (editorial layout, honors the concept) */}
      <section className="bg-card border-t border-border py-32 lg:py-40">
        <div className="w-full px-4 md:px-6">

          {/* Opening - section label */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-20 lg:mb-28">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-xs uppercase tracking-[0.25em] mb-12" style={{ color: LOOKIN_PURPLE }}>
                {t.conceptLabel}
              </p>

              {/* Editorial opening statement */}
              <h2
                className="text-5xl lg:text-7xl text-foreground tracking-tight mb-10 leading-[1.05] max-w-5xl"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)' }}
              >
                {t.conceptOpeningLine1}
                <br />
                <span style={{ color: LOOKIN_PURPLE }}>{t.conceptOpeningLine2}</span>
              </h2>
            </motion.div>
          </div>

          {/* The Inspiration - director's frame visual + concept text */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-6 lg:gap-12 mb-24 lg:mb-32 items-center">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-2 order-2 lg:order-1"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-black relative">
                <img
                  src={directorFrame}
                  alt="A director framing a scene with their hands - the inspiration behind the LOOKIN mark"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                {/* Subtle tint overlay to bind with brand */}
                <div
                  className="absolute inset-0 mix-blend-overlay opacity-40"
                  style={{ background: `linear-gradient(135deg, ${LOOKIN_PURPLE} 0%, transparent 60%)` }}
                />
              </div>
              <p className="text-xs uppercase tracking-widest mt-4 text-muted-foreground">
                {t.referenceCaption}
              </p>
            </motion.div>

            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-10 order-1 lg:order-2"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
            >
              <p
                className="text-2xl lg:text-3xl text-foreground leading-[1.4] mb-8"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 'var(--font-weight-medium)',
                  letterSpacing: '-0.01em',
                }}
              >
                {t.inspirationQuote}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                {t.inspirationBody1}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t.inspirationBody2}
              </p>
            </motion.div>
          </div>

          {/* Divider */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-20 lg:mb-24">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="h-px w-full" style={{ backgroundColor: 'var(--neutral-20)' }} />
            </motion.div>
          </div>

          {/* Three decisions with editorial weight */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-16">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-xs uppercase tracking-[0.25em] mb-6" style={{ color: LOOKIN_PURPLE }}>
                {t.threeDecisionsLabel}
              </p>
              <h3
                className="text-3xl lg:text-4xl text-foreground tracking-tight max-w-3xl leading-tight"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)' }}
              >
                {t.threeDecisionsTitle}
              </h3>
            </motion.div>
          </div>

          {/* Decision 01 - The Mark (large editorial card) */}
          <motion.div
            className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-6 lg:gap-12 mb-20 lg:mb-24 items-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            {/* Visual */}
            <div className="col-span-4 md:col-span-4 lg:col-span-6 lg:col-start-2">
              <div
                className="aspect-square rounded-lg flex items-center justify-center relative overflow-hidden"
                style={{ backgroundColor: 'var(--card)' }}
              >
                <svg viewBox="0 0 200 200" className="w-2/3 h-2/3" fill="none">
                  {/* Outer frame brackets - thicker, more confident */}
                  <path d="M 30 55 L 30 30 L 55 30" stroke="#111111" strokeWidth="4" strokeLinecap="round" />
                  <path d="M 145 30 L 170 30 L 170 55" stroke="#111111" strokeWidth="4" strokeLinecap="round" />
                  <path d="M 170 145 L 170 170 L 145 170" stroke="#111111" strokeWidth="4" strokeLinecap="round" />
                  <path d="M 55 170 L 30 170 L 30 145" stroke="#111111" strokeWidth="4" strokeLinecap="round" />
                  {/* Focus point + crosshair */}
                  <circle cx="100" cy="100" r="8" fill={LOOKIN_PURPLE} />
                  <line x1="100" y1="70" x2="100" y2="88" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
                  <line x1="100" y1="112" x2="100" y2="130" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
                  <line x1="70" y1="100" x2="88" y2="100" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
                  <line x1="112" y1="100" x2="130" y2="100" stroke="#111111" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
            </div>

            {/* Text */}
            <div className="col-span-4 md:col-span-4 lg:col-span-7 lg:col-start-9">
              <p className="text-xs uppercase tracking-[0.25em] mb-4" style={{ color: LOOKIN_PURPLE }}>
                {t.decision01Label}
              </p>
              <h3
                className="text-3xl lg:text-4xl text-foreground tracking-tight mb-6 leading-tight"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)' }}
              >
                {t.decision01Title}
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t.decision01Body}
              </p>
            </div>
          </motion.div>

          {/* Decision 02 - The Color (visual on right) */}
          <motion.div
            className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-6 lg:gap-12 mb-20 lg:mb-24 items-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            {/* Text */}
            <div className="col-span-4 md:col-span-4 lg:col-span-7 lg:col-start-2 order-2 lg:order-1">
              <p className="text-xs uppercase tracking-[0.25em] mb-4" style={{ color: LOOKIN_PURPLE }}>
                {t.decision02Label}
              </p>
              <h3
                className="text-3xl lg:text-4xl text-foreground tracking-tight mb-6 leading-tight"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)' }}
              >
                {t.decision02Title}
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t.decision02Body}
              </p>
            </div>

            {/* Visual */}
            <div className="col-span-4 md:col-span-4 lg:col-span-6 lg:col-start-10 order-1 lg:order-2">
              <div
                className="aspect-square rounded-lg flex flex-col items-center justify-center relative overflow-hidden"
                style={{ backgroundColor: LOOKIN_PURPLE }}
              >
                <p
                  className="text-white text-6xl lg:text-7xl mb-3"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 'var(--font-weight-medium)',
                    letterSpacing: '-0.02em',
                  }}
                >
                  #7C3AED
                </p>
                <p className="text-white/80 text-xs uppercase tracking-[0.35em]">{t.decision02SwatchLabel}</p>
              </div>
            </div>
          </motion.div>

          {/* Decision 03 - The System (palette on left) */}
          <motion.div
            className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-6 lg:gap-12 items-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            {/* Visual - palette */}
            <div className="col-span-4 md:col-span-4 lg:col-span-6 lg:col-start-2">
              <div className="aspect-square rounded-lg overflow-hidden flex border" style={{ borderColor: 'var(--neutral-20)' }}>
                <div className="flex-1 flex items-end p-4" style={{ backgroundColor: '#FFFFFF' }}>
                  <span className="text-xs uppercase tracking-widest" style={{ color: '#111111' }}>#FFFFFF</span>
                </div>
                <div className="flex-1 flex items-end p-4" style={{ backgroundColor: '#E5E5E5' }}>
                  <span className="text-xs uppercase tracking-widest" style={{ color: '#111111' }}>#E5E5E5</span>
                </div>
                <div className="flex-1 flex items-end p-4" style={{ backgroundColor: '#111111' }}>
                  <span className="text-xs uppercase tracking-widest" style={{ color: '#FFFFFF' }}>#111111</span>
                </div>
                <div className="flex-1 flex items-end p-4" style={{ backgroundColor: LOOKIN_PURPLE }}>
                  <span className="text-xs uppercase tracking-widest" style={{ color: '#FFFFFF' }}>Blurple</span>
                </div>
              </div>
            </div>

            {/* Text */}
            <div className="col-span-4 md:col-span-4 lg:col-span-7 lg:col-start-9">
              <p className="text-xs uppercase tracking-[0.25em] mb-4" style={{ color: LOOKIN_PURPLE }}>
                {t.decision03Label}
              </p>
              <h3
                className="text-3xl lg:text-4xl text-foreground tracking-tight mb-6 leading-tight"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)' }}
              >
                {t.decision03Title}
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t.decision03Body}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 02 - In Context (unified gallery, all clickable) */}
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
              <p className="text-xs uppercase tracking-widest mb-4" style={{ color: LOOKIN_PURPLE }}>{t.contextLabel}</p>
              <h2 className="text-4xl lg:text-5xl text-foreground tracking-tight mb-4">{t.contextTitle}</h2>
              <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                {t.contextBody}
              </p>
            </motion.div>
          </div>

          {/* Row 1 - Convention (large) + Storefront */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-4 lg:gap-6 mb-4 lg:mb-6">
            <motion.button
              onClick={() => openLightbox(0)}
              className="col-span-4 md:col-span-8 lg:col-span-9 lg:col-start-2 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-[3/2] rounded-lg overflow-hidden bg-black border" style={{ borderColor: 'var(--neutral-20)' }}>
                <img src={conventionScreen} alt={galleryImages[0].alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>

            <motion.button
              onClick={() => openLightbox(2)}
              className="col-span-4 md:col-span-8 lg:col-span-5 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-[3/2] rounded-lg overflow-hidden border" style={{ borderColor: 'var(--neutral-20)' }}>
                <img src={storefrontSign} alt={galleryImages[2].alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>
          </div>

          {/* Row 2 - Parking Billboard (full width hero) */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-4 lg:gap-6 mb-4 lg:mb-6">
            <motion.button
              onClick={() => openLightbox(1)}
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-[16/9] rounded-lg overflow-hidden border" style={{ borderColor: 'var(--neutral-20)' }}>
                <img src={parkingBillboard} alt={galleryImages[1].alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>
          </div>

          {/* Row 3 - Building sign + Keychain */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-4 lg:gap-6 mb-4 lg:mb-6">
            <motion.button
              onClick={() => openLightbox(3)}
              className="col-span-4 md:col-span-8 lg:col-span-9 lg:col-start-2 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-[3/2] rounded-lg overflow-hidden border" style={{ borderColor: 'var(--neutral-20)' }}>
                <img src={buildingSign} alt={galleryImages[3].alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>

            <motion.button
              onClick={() => openLightbox(5)}
              className="col-span-4 md:col-span-8 lg:col-span-5 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-[3/2] rounded-lg overflow-hidden border" style={{ borderColor: 'var(--neutral-20)' }}>
                <img src={keychain} alt={galleryImages[5].alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>
          </div>

          {/* Row 4 - Wood wall icon (full width finisher) */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-4 lg:gap-6">
            <motion.button
              onClick={() => openLightbox(4)}
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2 group cursor-pointer text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className="aspect-[16/9] rounded-lg overflow-hidden border" style={{ borderColor: 'var(--neutral-20)' }}>
                <img src={woodWallIcon} alt={galleryImages[4].alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              </div>
            </motion.button>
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
      <NextProject next="kobe-beef" />

      {/* Lightbox modal */}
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
