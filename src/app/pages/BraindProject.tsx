import { motion } from 'motion/react';
import { useLang } from '../components/LangProvider';
import { useTheme } from '../components/ThemeProvider';
import enContent from '../data/projects/braind/en';
import heContent from '../data/projects/braind/he';
import { BackToWork } from '../components/BackToWork';
import { ExternalLink } from 'lucide-react';
import { NextProject } from '../components/NextProject';

// Brand assets
import wordmarkWhite from '../../assets/projects/braind/brand/wordmark-white.png';
import wordmarkDark from '../../assets/projects/braind/brand/wordmark-dark.png';
import logoIcon from '../../assets/projects/braind/brand/logo-icon.png';
import logoIconWhite from '../../assets/projects/braind/brand/logo-icon-white.png';
import heroBackground from '../../assets/projects/braind/brand/hero-background.jpg';

// Mockups
import flagMockup from '../../assets/projects/braind/mockups/flag-mockup.png';
import laptopDashboard from '../../assets/projects/braind/mockups/laptop-dashboard.jpg';
import imacAssetReview from '../../assets/projects/braind/mockups/imac-asset-review.jpg';
import manSelectAsset from '../../assets/projects/braind/mockups/man-select-asset.jpg';
import womanGenerative from '../../assets/projects/braind/mockups/woman-generative.jpg';
import phoneCampaign from '../../assets/projects/braind/products/phone-campaign.png';
import screenDashboard from '../../assets/projects/braind/screens/screen-dashboard.jpg';
import screenGenerator from '../../assets/projects/braind/screens/screen-generator.jpg';
import screenVideoType from '../../assets/projects/braind/screens/screen-video-type.jpg';
import screenBrief from '../../assets/projects/braind/screens/screen-brief.jpg';
import screenPrompt from '../../assets/projects/braind/screens/screen-prompt.jpg';
import screenAssetReview from '../../assets/projects/braind/screens/screen-asset-review.jpg';
import screenDesignLab from '../../assets/projects/braind/screens/screen-design-lab.jpg';
import screenNewCampaign from '../../assets/projects/braind/screens/screen-new-campaign.jpg';
import screenCampaignManager from '../../assets/projects/braind/screens/screen-campaign-manager.jpg';

// Brand palette
const BRAIND_PURPLE = '#7C3AED';
const BRAIND_PURPLE_DEEP = '#5B21B6';
const BRAIND_PURPLE_LIGHT = '#A78BFA';
const BRAIND_BLACK = '#0B0613';

// Figma prototype - separate URLs for external link and embed
// Full URL with all params is for the "Open in Figma" external link
const FIGMA_PROTO_URL = 'https://www.figma.com/proto/JnI5ddtptXmsLomKO60htz/BRAIND?node-id=363-7503&scaling=scale-down&content-scaling=fixed&starting-point-node-id=363%3A7503&page-id=363%3A7494';
// Embed URL: use embed.figma.com domain (Kit 2.0), keep essential params only, drop the temporary `t` token and viewport
const FIGMA_EMBED_URL = 'https://embed.figma.com/proto/JnI5ddtptXmsLomKO60htz/BRAIND?node-id=363-7503&scaling=scale-down&content-scaling=fixed&starting-point-node-id=363%3A7503&page-id=363%3A7494&embed-host=studio-tom-arbeli';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.23, 1, 0.32, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

export function BraindProject() {
  const { lang } = useLang();
  const t = lang === 'he' ? heContent : enContent;
  const tags = t.tags;
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  return (
    <div className="bg-background">

      {/* ============================================================ */}
      {/* HERO - Full bleed background with B-pattern + glass mark     */}
      {/* ============================================================ */}
      <section className="relative min-h-[90vh] lg:min-h-[100vh] flex items-end overflow-hidden">
        {/* Hero background image */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${heroBackground})`,
            backgroundSize: 'cover',
            backgroundPosition: 'right center',
          }}
        />

        {/* Subtle darkening for text legibility on left */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(90deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.15) 35%, transparent 65%)',
          }}
        />

        {/* Bottom fade for clean section transition */}
        <div
          className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
          style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.25) 100%)' }}
        />

        <div className="relative z-10 w-full px-4 md:px-6 pb-20 lg:pb-32 pt-32 lg:pt-40">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-9 lg:col-start-2"
              variants={stagger}
              initial="hidden"
              animate="visible"
            >
              <BackToWork />
              <motion.div variants={fadeUp} className="flex items-center gap-3 mb-10">
                <img src={logoIconWhite} alt="" className="w-6 h-6 select-none" draggable={false} />
                <p
                  className="text-xs uppercase tracking-[0.4em] text-white/95"
                  style={{ fontFamily: 'var(--font-interface)', fontWeight: 'var(--font-weight-medium)' }}
                >
                  {t.heroEyebrow}
                </p>
              </motion.div>

              <motion.div variants={fadeUp} className="mb-10 lg:mb-14">
                <img
                  src={wordmarkWhite}
                  alt="BRAIND"
                  className="w-full max-w-[500px] md:max-w-[700px] lg:max-w-[900px] h-auto select-none"
                  draggable={false}
                  style={{ filter: 'drop-shadow(0 4px 30px rgba(0,0,0,0.3))' }}
                />
              </motion.div>

              <motion.p
                variants={fadeUp}
                className="text-xl md:text-2xl lg:text-3xl text-white max-w-2xl leading-[1.35] mb-12"
                style={{ fontFamily: 'var(--font-interface)', textShadow: '0 2px 20px rgba(0,0,0,0.3)' }}
              >
                {t.heroTagline}
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-2.5">
                {tags.map(tag => (
                  <span
                    key={tag}
                    className="text-xs uppercase tracking-[0.2em] px-4 py-2 rounded-full backdrop-blur-md"
                    style={{
                      color: '#FFFFFF',
                      backgroundColor: 'rgba(255,255,255,0.15)',
                      border: '1px solid rgba(255,255,255,0.3)',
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
              viewport={{ once: true, margin: "-100px" }}
              variants={stagger}
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10">
                {t.meta.map(m => (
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
      {/* THE BRIEF                                                      */}
      {/* ============================================================ */}
      <section className="bg-background border-b border-border py-24 lg:py-32">
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">

            {/* Section label */}
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2 mb-10 lg:mb-14"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{t.briefLabel}</p>
            </motion.div>

            {/* Left: Main narrative */}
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

            {/* Right: Challenge card */}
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

            {/* RESEARCH                                                       */}
      {/* ============================================================ */}
      <section className="py-24 lg:py-32" style={{ backgroundColor: isDark ? BRAIND_BLACK : 'var(--background)' }}>
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">

            {/* Opening */}
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2 mb-16 lg:mb-20"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <p
                className="text-[10px] uppercase tracking-[0.3em] mb-5"
                style={{ color: BRAIND_PURPLE_LIGHT }}
              >
                {t.researchLabel}
              </p>
              <p
                className="text-xl lg:text-2xl max-w-xl"
                style={{ color: isDark ? 'rgba(255,255,255,0.5)' : 'var(--foreground)', opacity: isDark ? 1 : 0.7, fontFamily: 'var(--font-interface)', fontStyle: 'italic' }}
              >
                {t.researchTagline}
              </p>
            </motion.div>

            {/* 4 Stats */}
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10">
                {t.researchStats.map(({ stat, label }) => (
                  <motion.div
                    key={stat}
                    variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] } } }}
                  >
                    <div className="border-t pt-6" style={{ borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'var(--border)' }}>
                      <p
                        className="text-5xl lg:text-6xl mb-3 leading-none"
                        style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', color: BRAIND_PURPLE_LIGHT }}
                      >
                        {stat}
                      </p>
                      <p className="text-sm leading-relaxed" style={{ color: isDark ? 'rgba(255,255,255,0.45)' : 'var(--muted-foreground)' }}>
                        {label}
                      </p>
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

      {/* ============================================================ */}
      {/* DESIGN & BUILD - UX SCREENS WALKTHROUGH                       */}
      {/* ============================================================ */}
      <section className="bg-background border-t border-border py-24 lg:py-40">
        <div className="w-full px-4 md:px-6">

          {/* Opening */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-24 lg:mb-32">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-xs uppercase tracking-[0.35em] mb-8" style={{ color: BRAIND_PURPLE }}>
                {t.dabLabel}
              </p>
              <h2
                className="text-5xl lg:text-7xl text-foreground tracking-tight leading-[1.0] max-w-5xl mb-10"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.03em' }}
              >
                {t.dabTitle}{' '}
                <span style={{ color: BRAIND_PURPLE, fontFamily: 'var(--font-accent)' }}>{t.dabTitleAccent}</span>
              </h2>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-3xl">
                {t.dabBody}
              </p>
            </motion.div>
          </div>

          {/* Screen 01 - Dashboard */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-24 lg:mb-32">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-9 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.0, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="rounded-2xl overflow-hidden border border-border/40 shadow-xl">
                <img
                  src={screenDashboard}
                  alt="BRAIND Dashboard showing Revenue $24.86K, Clicks 7,853, Performance Overview and Clicks Insights charts"
                  className="w-full h-auto select-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
            </motion.div>
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-5 flex flex-col justify-center mt-8 lg:mt-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.0, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-[10px] uppercase tracking-[0.35em] mb-6" style={{ color: BRAIND_PURPLE }}>{t.dabScreens[0].num}</p>
              <h3
                className="text-2xl lg:text-3xl text-foreground mb-5 leading-snug"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.02em' }}
              >
                {t.dabScreens[0].title}
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed mb-4">
                {t.dabScreens[0].body}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed opacity-70">
                {t.dabScreens[0].footnote}
              </p>
            </motion.div>
          </div>

          {/* Screen 02 + 03 - Select Asset & Choose Video */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-24 lg:mb-32">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-4 lg:col-start-2 flex flex-col justify-center order-2 lg:order-1 mt-8 lg:mt-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.0, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-[10px] uppercase tracking-[0.35em] mb-6" style={{ color: BRAIND_PURPLE }}>{t.dabScreen0203Label}</p>
              <h3
                className="text-2xl lg:text-3xl text-foreground mb-5 leading-snug"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.02em' }}
              >
                {t.dabScreen0203Title}
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed mb-4">
                {t.dabScreen0203Body}
              </p>
            </motion.div>
            <motion.div
              className="col-span-2 md:col-span-4 lg:col-span-5 order-1 lg:order-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.0, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="rounded-2xl overflow-hidden border border-border/40 shadow-lg">
                <img
                  src={screenGenerator}
                  alt="BRAIND Select Asset screen showing Brand, Social Media, Video and Website asset types"
                  className="w-full h-auto select-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
            </motion.div>
            <motion.div
              className="col-span-2 md:col-span-4 lg:col-span-5 order-3"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.0, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="rounded-2xl overflow-hidden border border-border/40 shadow-lg">
                <img
                  src={screenVideoType}
                  alt="BRAIND Choose Video screen with Social Media Story, Weekend Sale Promo, Product Spotlight and Customer Testimonial"
                  className="w-full h-auto select-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>

          {/* Screen 04 - The Brief */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-24 lg:mb-32">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-9 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.0, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="rounded-2xl overflow-hidden border border-border/40 shadow-xl">
                <img
                  src={screenBrief}
                  alt="BRAIND Weekend Sale Promo brief with structured questions about promotion, platform, subtitles, logo and tone"
                  className="w-full h-auto select-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
            </motion.div>
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-5 flex flex-col justify-center mt-8 lg:mt-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.0, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-[10px] uppercase tracking-[0.35em] mb-6" style={{ color: BRAIND_PURPLE }}>{t.dabScreens[2].num}</p>
              <h3
                className="text-2xl lg:text-3xl text-foreground mb-5 leading-snug"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.02em' }}
              >
                {t.dabScreens[2].title}
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed mb-4">
                {t.dabScreens[2].body}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed opacity-70">
                {t.dabScreens[2].footnote}
              </p>
            </motion.div>
          </div>

          {/* Screen 05 + 06 - Prompt & Asset Review */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-24 lg:mb-32">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.0, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="rounded-2xl overflow-hidden border border-border/40 shadow-lg mb-5">
                <img
                  src={screenPrompt}
                  alt="BRAIND Generative Prompt screen with auto-generated AI prompt for Weekend Sale Promo video"
                  className="w-full h-auto select-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
              <p className="text-[10px] uppercase tracking-[0.35em] mb-3" style={{ color: BRAIND_PURPLE }}>{t.dabScreen0506Label1}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t.dabScreen0506Prompt}
              </p>
            </motion.div>
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-7 mt-8 lg:mt-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.0, delay: 0.12, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="rounded-2xl overflow-hidden border border-border/40 shadow-lg mb-5">
                <img
                  src={screenAssetReview}
                  alt="BRAIND Asset Review showing three Weekend Sale Promo video options at 1080x1920"
                  className="w-full h-auto select-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
              <p className="text-[10px] uppercase tracking-[0.35em] mb-3" style={{ color: BRAIND_PURPLE }}>{t.dabScreen0506Label2}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t.dabScreen0506Review}
              </p>
            </motion.div>
          </div>

          {/* Screen 07 - Design Lab */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-24 lg:mb-32">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-2 flex flex-col justify-center order-2 lg:order-1 mt-8 lg:mt-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.0, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-[10px] uppercase tracking-[0.35em] mb-6" style={{ color: BRAIND_PURPLE }}>{t.dabScreens[1].num}</p>
              <h3
                className="text-2xl lg:text-3xl text-foreground mb-5 leading-snug"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.02em' }}
              >
                {t.dabScreens[1].title}
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed mb-4">
                {t.dabScreens[1].body}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed opacity-70">
                {t.dabScreens[1].footnote}
              </p>
            </motion.div>
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-9 order-1 lg:order-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.0, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="rounded-2xl overflow-hidden border border-border/40 shadow-xl">
                <img
                  src={screenDesignLab}
                  alt="BRAIND Design Lab Mode with dark canvas, isolated 9:16 video asset and minimal editing toolbar"
                  className="w-full h-auto select-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>

          {/* Screen 08 + 09 - New Campaign & Campaign Manager */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.0, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="rounded-2xl overflow-hidden border border-border/40 shadow-lg mb-5">
                <img
                  src={screenNewCampaign}
                  alt="BRAIND New Campaign form auto-filled with Message 20% off dog food, Platform Instagram Facebook WhatsApp, Duration May 8-11, Format 9:16"
                  className="w-full h-auto select-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
              <p className="text-[10px] uppercase tracking-[0.35em] mb-3" style={{ color: BRAIND_PURPLE }}>{t.dabScreen0809Label1}</p>
              <h3
                className="text-xl lg:text-2xl text-foreground mb-3 leading-snug"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.02em' }}
              >
                {t.dabScreen0809Title1}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t.dabScreen0809Body1}
              </p>
            </motion.div>

            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-7 mt-8 lg:mt-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.0, delay: 0.12, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="rounded-2xl overflow-hidden border border-border/40 shadow-lg mb-5">
                <img
                  src={screenCampaignManager}
                  alt="BRAIND Campaign Manager showing Weekend Dog Food Sale as Active campaign with Views 0, Clicks 0 - just launched"
                  className="w-full h-auto select-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
              <p className="text-[10px] uppercase tracking-[0.35em] mb-3" style={{ color: BRAIND_PURPLE }}>{t.dabScreen0809Label2}</p>
              <h3
                className="text-xl lg:text-2xl text-foreground mb-3 leading-snug"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.02em' }}
              >
                {t.dabScreen0809Title2}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t.dabScreen0809Body2}
              </p>
            </motion.div>
          </div>

        </div>
      </section>

      {/* SECTION 01 - THE PRODUCT (UX/UI - DOMINANT)                  */}
      {/* ============================================================ */}
      <section className="bg-background py-24 lg:py-40 overflow-hidden">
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
              <p className="text-xs uppercase tracking-[0.35em] mb-8" style={{ color: BRAIND_PURPLE }}>
                {t.productLabel}
              </p>
              <h2
                className="text-5xl lg:text-7xl text-foreground tracking-tight leading-[1.0] max-w-5xl mb-10"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.03em' }}
              >
                {t.productTitle}
                <br />
                <span style={{ color: BRAIND_PURPLE, fontFamily: 'var(--font-accent)' }}>{t.productTitleAccent}</span>
              </h2>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-3xl">
                {t.productBody}
              </p>
            </motion.div>
          </div>

          {/* Dashboard hero - clean laptop showcase (the new good one) */}
          <motion.div
            className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-24 lg:mb-32"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.1, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2">
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src={laptopDashboard}
                  alt="BRAIND dashboard on laptop"
                  className="w-full h-auto select-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
              <p className="text-xs uppercase tracking-[0.25em] mt-5 text-muted-foreground">
                {t.dashboardCaption}
              </p>
            </div>
          </motion.div>

          {/* Design principles - the UX thinking */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-16">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-xs uppercase tracking-[0.3em] mb-6" style={{ color: BRAIND_PURPLE }}>
                {t.principlesLabel}
              </p>
              <h3
                className="text-4xl lg:text-5xl text-foreground tracking-tight leading-tight max-w-4xl"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.02em' }}
              >
                {t.principlesTitle} <em style={{ fontFamily: 'var(--font-accent)', color: BRAIND_PURPLE }}>{t.principlesTitleAccent}</em> {t.principlesTitleSuffix}
              </h3>
            </motion.div>
          </div>

          {/* Four pillars of the UX thinking - 2x2 grid */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-6 lg:gap-8 mb-32 lg:mb-40">
            {t.principles.map((p, i) => (
              <motion.div
                key={p.num}
                className="col-span-4 md:col-span-4 lg:col-span-7"
                style={i % 2 === 0 ? { gridColumnStart: 2 } : { gridColumnStart: 9 }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: (i % 2) * 0.1, ease: [0.23, 1, 0.32, 1] }}
              >
                <div className="border-t border-border pt-8">
                  <p
                    className="text-xs tracking-[0.3em] mb-5"
                    style={{ color: BRAIND_PURPLE, fontFamily: 'var(--font-interface)' }}
                  >
                    {p.num}
                  </p>
                  <h4
                    className="text-2xl lg:text-3xl mb-5 tracking-tight text-foreground"
                    style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)' }}
                  >
                    {p.title}
                  </h4>
                  <p className="text-base lg:text-lg leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* In the wild - lifestyle proof: real people using the product */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-12">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-xs uppercase tracking-[0.3em] mb-6" style={{ color: BRAIND_PURPLE }}>
                {t.wildLabel}
              </p>
              <h3
                className="text-3xl lg:text-4xl text-foreground tracking-tight leading-tight max-w-3xl"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)' }}
              >
                {t.wildTitle}
              </h3>
            </motion.div>
          </div>

          {/* Two lifestyle shots - man + woman using BRAIND */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-4 lg:gap-6 mb-4 lg:mb-6">
            <motion.div
              className="col-span-4 md:col-span-4 lg:col-span-7 lg:col-start-2"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="rounded-xl overflow-hidden aspect-[3/2]">
                <img src={manSelectAsset} alt="Designer selecting an asset type in BRAIND" className="w-full h-full object-cover select-none" draggable={false} loading="lazy" />
              </div>
              <p className="text-xs uppercase tracking-[0.2em] mt-4 text-muted-foreground">{t.wildCaption1}</p>
            </motion.div>

            <motion.div
              className="col-span-4 md:col-span-4 lg:col-span-7 lg:col-start-9"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="rounded-xl overflow-hidden aspect-[3/2]">
                <img src={womanGenerative} alt="Marketer writing a generative prompt in BRAIND" className="w-full h-full object-cover select-none" draggable={false} loading="lazy" />
              </div>
              <p className="text-xs uppercase tracking-[0.2em] mt-4 text-muted-foreground">{t.wildCaption2}</p>
            </motion.div>
          </div>

          {/* iMac asset review - wide cinematic shot */}
          <motion.div
            className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mt-4 lg:mt-6"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.0, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2">
              <div className="rounded-xl overflow-hidden aspect-[16/10]">
                <img src={imacAssetReview} alt="BRAIND Asset Review on desktop" className="w-full h-full object-cover select-none" draggable={false} loading="lazy" />
              </div>
              <p className="text-xs uppercase tracking-[0.2em] mt-4 text-muted-foreground">{t.wildCaption3}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 02 - THE IDENTITY (compact - "side dish")            */}
      {/* ============================================================ */}
      <section
        className="relative py-24 lg:py-32 overflow-hidden"
        style={{ backgroundColor: isDark ? BRAIND_BLACK : 'var(--background)' }}
      >
        {/* Subtle purple atmosphere */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at 80% 50%, ${BRAIND_PURPLE}20 0%, transparent 60%)`,
          }}
        />

        <div className="relative w-full px-4 md:px-6">

          {/* Section opener - compact */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-16 lg:mb-20">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-xs uppercase tracking-[0.35em] mb-6" style={{ color: BRAIND_PURPLE_LIGHT }}>
                {t.identityLabel}
              </p>
              <h2
                className="text-4xl lg:text-6xl tracking-tight leading-[1.05] max-w-4xl"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.03em', color: isDark ? '#FFFFFF' : 'var(--foreground)' }}
              >
                {t.identityTitle} <em style={{ fontFamily: 'var(--font-accent)', color: BRAIND_PURPLE_LIGHT }}>{t.identityTitleAccent}</em> {t.identityTitleSuffix}
              </h2>
            </motion.div>
          </div>

          {/* Single split row: icon + brief story + flag mockup */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-6 lg:gap-8 items-center">

            {/* Logo + explanation */}
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="grid grid-cols-3 gap-6 items-center">
                {/* The mark */}
                <div className="col-span-1">
                  <div
                    className="aspect-square rounded-xl flex items-center justify-center p-6 lg:p-8"
                    style={{ backgroundColor: BRAIND_PURPLE }}
                  >
                    <img
                      src={logoIconWhite}
                      alt="BRAIND mark"
                      className="w-full h-full object-contain select-none"
                      draggable={false}
                    />
                  </div>
                </div>

                {/* Brief story */}
                <div className="col-span-2">
                  <p className="text-base lg:text-lg leading-relaxed mb-3" style={{ color: isDark ? 'rgba(255,255,255,0.85)' : 'var(--foreground)' }}>
                    {t.identityBody1}
                  </p>
                  <p className="text-base lg:text-lg leading-relaxed" style={{ color: isDark ? 'rgba(255,255,255,0.65)' : 'var(--muted-foreground)' }}>
                    {t.identityBody2Plain} <strong style={{ color: isDark ? '#FFFFFF' : 'var(--foreground)' }}>{t.identityBody2Bold}</strong>{t.identityBody2Suffix}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Flag mockup as proof of identity in the wild */}
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-10"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="rounded-xl overflow-hidden aspect-[3/2]" style={{ backgroundColor: '#000' }}>
                <img src={flagMockup} alt="BRAIND brand flag" className="w-full h-full object-cover select-none" draggable={false} loading="lazy" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 03 - LIVE PROTOTYPE (the showpiece)                  */}
      {/* ============================================================ */}
      <section className="bg-background py-24 lg:py-40 overflow-hidden">
        <div className="w-full px-4 md:px-6">

          {/* Section opener */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-16 lg:mb-20">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="flex items-center gap-3 mb-6">
                <p className="text-xs uppercase tracking-[0.35em]" style={{ color: BRAIND_PURPLE }}>
                  {t.protoLabel}
                </p>
                <span
                  className="text-[10px] uppercase tracking-[0.25em] px-2.5 py-1 rounded-full"
                  style={{
                    color: BRAIND_PURPLE,
                    backgroundColor: `${BRAIND_PURPLE}15`,
                    border: `1px solid ${BRAIND_PURPLE}30`,
                  }}
                >
                  {t.protoBadge}
                </span>
              </div>
              <h2
                className="text-5xl lg:text-7xl text-foreground tracking-tight leading-[1.0] max-w-5xl mb-8"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.03em' }}
              >
                {t.protoTitle} <em style={{ fontFamily: 'var(--font-accent)', color: BRAIND_PURPLE }}>{t.protoTitleAccent}</em>
              </h2>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-3xl">
                {t.protoBody}
              </p>
            </motion.div>
          </div>

          {/* Live Figma embed */}
          <motion.div
            className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.0, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2">
              {/* Browser-chrome wrapper for context */}
              <div className="rounded-2xl overflow-hidden border border-border shadow-2xl bg-card">
                {/* Faux browser chrome */}
                <div className="flex items-center gap-3 px-5 py-3 border-b border-border" style={{ backgroundColor: 'var(--neutral-95)' }}>
                  <div className="flex gap-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#FF5F57' }} />
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#FEBC2E' }} />
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#28C840' }} />
                  </div>
                  <div className="flex-1 flex items-center justify-center">
                    <div className="text-xs text-muted-foreground px-3 py-1 rounded-md bg-card" style={{ fontFamily: 'var(--font-interface)' }}>
                      {t.protoChromeLabel}
                    </div>
                  </div>
                  <a
                    href={FIGMA_PROTO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>{t.protoOpenInFigma}</span>
                  </a>
                </div>

                {/* The iframe itself */}
                <div className="relative" style={{ aspectRatio: '16/10', backgroundColor: BRAIND_BLACK }}>
                  <iframe
                    src={FIGMA_EMBED_URL}
                    title="BRAIND Interactive Prototype"
                    className="absolute inset-0 w-full h-full"
                    allowFullScreen
                    loading="lazy"
                    style={{ border: 0 }}
                  />
                </div>
              </div>

              {/* Caveat note */}
              <p className="text-xs text-muted-foreground mt-5 text-center" style={{ fontFamily: 'var(--font-interface)' }}>
                {t.protoHint}
              </p>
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
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-xs uppercase tracking-[0.35em] mb-6" style={{ color: BRAIND_PURPLE }}>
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
      <NextProject next="go-long" />
    </div>
  );
}
