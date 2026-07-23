import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { NextProject } from '../components/NextProject';
import { useLang } from '../components/LangProvider';
import { useTheme } from '../components/ThemeProvider';
import enContent from '../data/projects/allygie/en';
import heContent from '../data/projects/allygie/he';

// Brand assets
import wordmarkWhite from '../../assets/projects/allygie/brand/wordmark-white.png';
import logoIcon from '../../assets/projects/allygie/brand/logo-icon.png';
import logoIconWhite from '../../assets/projects/allygie/brand/logo-icon-white.png';

// Mockups
import phonesPairDark from '../../assets/projects/allygie/mockups/phones-pair-dark.jpg';
import homeSplash from '../../assets/projects/allygie/mockups/home-splash.jpg';
import screenHome from '../../assets/projects/allygie/screens/screen-home.jpg';
import screenScan from '../../assets/projects/allygie/screens/screen-scan.jpg';
import screenNotGood from '../../assets/projects/allygie/screens/screen-not-good.jpg';
import screenGreat from '../../assets/projects/allygie/screens/screen-great.jpg';
import screenRestaurants from '../../assets/projects/allygie/screens/screen-restaurants.jpg';
import screenSos from '../../assets/projects/allygie/screens/screen-sos.jpg';
import notGoodDetail from '../../assets/projects/allygie/mockups/not-good-detail.jpg';

// Video
import previewVideo from '../../assets/projects/allygie/videos/preview.mp4';
import previewPoster from '../../assets/projects/allygie/videos/preview-poster.jpg';
import { BackToWork } from '../components/BackToWork';

// Brand palette - neutral mono + semantic accents
const ALLYGIE_BLACK = '#0A0A0A';
const ALLYGIE_DARK = '#171717';
const ALLYGIE_RED = '#E63946';     // semantic - NOT GOOD / danger

// Figma prototype URLs
const FIGMA_PROTO_URL = 'https://www.figma.com/proto/r95NkQrx34dlIjF1VkQoni/Allygee?node-id=1391-4709&viewport=329%2C61%2C0.09&t=L6gODHx9MOyLl4GE-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1196%3A4556&page-id=1042%3A2151';
// Embed: use embed.figma.com domain, drop the temporary `t` token
const FIGMA_EMBED_URL = 'https://embed.figma.com/proto/r95NkQrx34dlIjF1VkQoni/Allygee?node-id=1391-4709&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1196%3A4556&page-id=1042%3A2151&embed-host=studio-tom-arbeli';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.23, 1, 0.32, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

export function AllygieProject() {
  const { lang } = useLang();
  const t = lang === 'he' ? heContent : enContent;
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  return (
    <div className="bg-background">

      {/* ============================================================ */}
      {/* HERO - Mono black with semantic red/green hint               */}
      {/* ============================================================ */}
      <section
        className="relative min-h-[90vh] lg:min-h-[100vh] flex items-end overflow-hidden"
        style={{ backgroundColor: ALLYGIE_BLACK }}
      >
        {/* Phones-on-rocks background - subtle, overlaid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${phonesPairDark})`,
            backgroundSize: 'cover',
            backgroundPosition: 'right center',
            opacity: 0.55,
          }}
        />

        {/* Strong left-to-right dark gradient for text legibility */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(90deg, ${ALLYGIE_BLACK} 0%, rgba(10,10,10,0.85) 30%, rgba(10,10,10,0.3) 70%, transparent 100%)`,
          }}
        />

        {/* Bottom fade */}
        <div
          className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
          style={{ background: `linear-gradient(180deg, transparent 0%, ${ALLYGIE_BLACK} 100%)` }}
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
              <BackToWork className="mb-10" />

              {/* Eyebrow */}
              <motion.div variants={fadeUp} className="flex items-center gap-3 mb-10">
                <img src={logoIconWhite} alt="" className="w-7 h-7 select-none" draggable={false} />
                <p
                  className="text-xs uppercase tracking-[0.4em] text-white/95"
                  style={{ fontFamily: 'var(--font-interface)', fontWeight: 'var(--font-weight-medium)' }}
                >
                  {t.heroEyebrow}
                </p>
              </motion.div>

              {/* Wordmark */}
              <motion.div variants={fadeUp} className="mb-10 lg:mb-14">
                <img
                  src={wordmarkWhite}
                  alt="Allygie"
                  className="w-full max-w-[480px] md:max-w-[640px] lg:max-w-[800px] h-auto select-none"
                  draggable={false}
                  style={{ filter: 'drop-shadow(0 4px 30px rgba(0,0,0,0.4))' }}
                />
              </motion.div>

              {/* Tagline */}
              <motion.p
                variants={fadeUp}
                className="text-xl md:text-2xl lg:text-3xl text-white max-w-2xl leading-[1.35] mb-12"
                style={{ fontFamily: 'var(--font-interface)' }}
              >
                {t.heroTagline} <em style={{ fontFamily: 'var(--font-accent)', color: '#FFFFFF', opacity: 0.8 }}>{t.heroTaglineAccent}</em>
              </motion.p>

              {/* Tag chips */}
              <motion.div variants={fadeUp} className="flex flex-wrap gap-2.5">
                {t.tags.map(tag => (
                  <span
                    key={tag}
                    className="text-xs uppercase tracking-[0.2em] px-4 py-2 rounded-full backdrop-blur-md"
                    style={{
                      color: '#FFFFFF',
                      backgroundColor: 'rgba(255,255,255,0.12)',
                      border: '1px solid rgba(255,255,255,0.25)',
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
      {/* BRAND FILM - mood reel, right after the hero                  */}
      {/* ============================================================ */}
      <section
        className="relative py-20 lg:py-28 overflow-hidden"
        style={{ backgroundColor: isDark ? ALLYGIE_DARK : 'var(--background)' }}
      >
        <div className="relative w-full px-4 md:px-6">

          {/* Section opener */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-12 lg:mb-16">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-xs uppercase tracking-[0.35em] mb-6" style={{ color: isDark ? '#FFFFFF' : 'var(--foreground)', opacity: 0.55 }}>
                {t.brandFilmLabel}
              </p>
              <h2
                className="text-4xl lg:text-6xl tracking-tight leading-[1.05] max-w-4xl mb-6"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.03em', color: isDark ? '#FFFFFF' : 'var(--foreground)' }}
              >
                {t.brandFilmTitle} <em style={{ fontFamily: 'var(--font-accent)', color: isDark ? '#FFFFFF' : 'var(--foreground)', opacity: 0.75 }}>{t.brandFilmTitleAccent}</em>
              </h2>
              <p className="text-base lg:text-lg leading-relaxed max-w-3xl" style={{ color: isDark ? 'rgba(255,255,255,0.6)' : 'var(--muted-foreground)' }}>
                {t.brandFilmBody}
              </p>
            </motion.div>
          </div>

          {/* Video player */}
          <motion.div
            className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.0, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2">
              <div className="rounded-2xl overflow-hidden shadow-2xl" style={{ backgroundColor: ALLYGIE_BLACK }}>
                <video
                  src={previewVideo}
                  poster={previewPoster}
                  className="w-full h-auto select-none"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                />
              </div>
            </div>
          </motion.div>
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
      <section className="py-24 lg:py-32" style={{ backgroundColor: isDark ? ALLYGIE_BLACK : 'var(--background)' }}>
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">

            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2 mb-16 lg:mb-20"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <p
                className="text-[10px] uppercase tracking-[0.3em] mb-5"
                style={{ color: isDark ? 'rgba(255,255,255,0.35)' : 'var(--muted-foreground)' }}
              >
                {t.researchLabel}
              </p>
              <p
                className="text-xl lg:text-2xl max-w-xl"
                style={{ color: isDark ? 'rgba(255,255,255,0.45)' : 'var(--foreground)', opacity: isDark ? 1 : 0.7, fontFamily: 'var(--font-interface)', fontStyle: 'italic' }}
              >
                {t.researchTagline}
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
                {t.researchStats.map(({ stat, label }) => (
                  <motion.div
                    key={stat}
                    variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] } } }}
                  >
                    <div className="border-t pt-6" style={{ borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'var(--border)' }}>
                      <p
                        className="text-5xl lg:text-6xl mb-3 leading-none"
                        style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', color: ALLYGIE_RED }}
                      >
                        {stat}
                      </p>
                      <p className="text-sm leading-relaxed" style={{ color: isDark ? 'rgba(255,255,255,0.4)' : 'var(--muted-foreground)' }}>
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
      {/* DESIGN PRINCIPLES (after research)                            */}
      {/* ============================================================ */}
      <section className="bg-background border-t border-border py-24 lg:py-40">
        <div className="w-full px-4 md:px-6">

          {/* Design principles */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-16">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-xs uppercase tracking-[0.3em] mb-6" style={{ color: ALLYGIE_RED }}>
                {t.principlesLabel}
              </p>
              <h3
                className="text-4xl lg:text-5xl text-foreground tracking-tight leading-tight max-w-4xl"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.02em' }}
              >
                {t.principlesTitle} <em style={{ fontFamily: 'var(--font-accent)', color: ALLYGIE_RED }}>{t.principlesTitleAccent}</em>
              </h3>
            </motion.div>
          </div>

          {/* 4 Pillars */}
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
                    style={{ color: ALLYGIE_RED, fontFamily: 'var(--font-interface)' }}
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

        </div>
      </section>

            {/* ============================================================ */}
      {/* DESIGN & BUILD - APP SCREENS WALKTHROUGH                      */}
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
              <p className="text-xs uppercase tracking-[0.35em] mb-8" style={{ color: ALLYGIE_RED }}>
                {t.dabLabel}
              </p>
              <h2
                className="text-5xl lg:text-7xl text-foreground tracking-tight leading-[1.0] max-w-5xl mb-10"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.03em' }}
              >
                {t.dabTitle}{' '}
                <span style={{ color: ALLYGIE_RED, fontFamily: 'var(--font-accent)' }}>{t.dabTitleAccent}</span>
              </h2>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-3xl">
                {t.dabBody}
              </p>
            </motion.div>
          </div>

          {/* Screen 01 + 02 - Home & Scan */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-24 lg:mb-32 items-center">
            <motion.div
              className="col-span-4 md:col-span-4 lg:col-span-4 lg:col-start-2 flex flex-col justify-center order-2 md:order-1 mt-8 lg:mt-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.0, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-[10px] uppercase tracking-[0.35em] mb-6" style={{ color: ALLYGIE_RED }}>{t.screen0102Label1}</p>
              <h3
                className="text-2xl lg:text-3xl text-foreground mb-5 leading-snug"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.02em' }}
              >
                {t.screen0102Title}
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed mb-6">
                {t.screen0102Body1}
              </p>
              <p className="text-[10px] uppercase tracking-[0.35em] mb-6 mt-4" style={{ color: ALLYGIE_RED }}>{t.screen0102Label2}</p>
              <p className="text-base text-muted-foreground leading-relaxed">
                {t.screen0102Body2}
              </p>
            </motion.div>
            <motion.div
              className="col-span-2 md:col-span-2 lg:col-span-3 lg:col-start-7 order-1 md:order-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.0, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="rounded-2xl overflow-hidden border border-border/30 shadow-xl">
                <img
                  src={screenHome}
                  alt="Allygie home screen showing personalized greeting, recent scan history and safe restaurant recommendations"
                  className="w-full h-auto select-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
            </motion.div>
            <motion.div
              className="col-span-2 md:col-span-2 lg:col-span-3 lg:col-start-11 order-3 mt-8 md:mt-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.0, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="rounded-2xl overflow-hidden border border-border/30 shadow-xl">
                <img
                  src={screenScan}
                  alt="Allygie barcode scanner screen with live camera view and scan/upload/web options"
                  className="w-full h-auto select-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>

          {/* Screen 03 + 04 - NOT GOOD & GREAT */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-24 lg:mb-32 items-center">
            <motion.div
              className="col-span-2 md:col-span-3 lg:col-span-3 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.0, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="rounded-2xl overflow-hidden border border-border/30 shadow-xl">
                <img
                  src={screenNotGood}
                  alt="Allygie NOT GOOD red screen showing dairy product alert with ingredients list"
                  className="w-full h-auto select-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
            </motion.div>
            <motion.div
              className="col-span-2 md:col-span-3 lg:col-span-3 lg:col-start-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.0, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="rounded-2xl overflow-hidden border border-border/30 shadow-xl">
                <img
                  src={screenGreat}
                  alt="Allygie GREAT green screen showing safe product confirmation for gluten-free bread"
                  className="w-full h-auto select-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
            </motion.div>
            <motion.div
              className="col-span-4 md:col-span-2 lg:col-span-5 lg:col-start-10 flex flex-col justify-center mt-8 lg:mt-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.0, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-[10px] uppercase tracking-[0.35em] mb-6" style={{ color: ALLYGIE_RED }}>{t.screen0304Label}</p>
              <h3
                className="text-2xl lg:text-3xl text-foreground mb-5 leading-snug"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.02em' }}
              >
                {t.screen0304Title}
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed">
                {t.screen0304Body}
              </p>
            </motion.div>
          </div>

          {/* Screen 05 - Restaurants */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-24 lg:mb-32 items-center">
            <motion.div
              className="col-span-4 md:col-span-4 lg:col-span-4 lg:col-start-2 flex flex-col justify-center order-2 md:order-1 mt-8 lg:mt-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.0, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-[10px] uppercase tracking-[0.35em] mb-6" style={{ color: ALLYGIE_RED }}>{t.screen05Label}</p>
              <h3
                className="text-2xl lg:text-3xl text-foreground mb-5 leading-snug"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.02em' }}
              >
                {t.screen05Title}
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed">
                {t.screen05Body}
              </p>
            </motion.div>
            <motion.div
              className="col-span-4 md:col-span-3 lg:col-span-4 lg:col-start-7 order-1 md:order-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.0, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="rounded-2xl overflow-hidden border border-border/30 shadow-xl">
                <img
                  src={screenRestaurants}
                  alt="Allygie Explore screen showing restaurants filtered by Gluten and Dairy allergy profile"
                  className="w-full h-auto select-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>

          {/* Screen 06 - SOS */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 items-center">
            <motion.div
              className="col-span-4 md:col-span-5 lg:col-span-7 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.0, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="rounded-2xl overflow-hidden border border-border/30 shadow-xl">
                <img
                  src={screenSos}
                  alt="Allygie Emergency screen showing EMERGENCY alert with 5 minute ETA countdown and Yes Send Help button"
                  className="w-full h-auto select-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
            </motion.div>
            <motion.div
              className="col-span-4 md:col-span-3 lg:col-span-5 lg:col-start-10 flex flex-col justify-center mt-8 lg:mt-0"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.0, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-[10px] uppercase tracking-[0.35em] mb-6" style={{ color: ALLYGIE_RED }}>{t.screen06Label}</p>
              <h3
                className="text-2xl lg:text-3xl text-foreground mb-5 leading-snug"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.02em' }}
              >
                {t.screen06Title}
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed mb-4">
                {t.screen06Body}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed opacity-70">
                "{t.screen06Quote}"
              </p>
            </motion.div>
          </div>

        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 01 - THE PRODUCT (the moment of fear → action)       */}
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
              <p className="text-xs uppercase tracking-[0.35em] mb-8" style={{ color: ALLYGIE_RED }}>
                {t.productLabel}
              </p>
              <h2
                className="text-5xl lg:text-7xl text-foreground tracking-tight leading-[1.0] max-w-5xl mb-10"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.03em' }}
              >
                {t.productTitle}
                <br />
                <span style={{ color: ALLYGIE_RED, fontFamily: 'var(--font-accent)' }}>{t.productTitleAccent}</span>
              </h2>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-3xl">
                {t.productBody} <strong className="text-foreground">{t.productBodyStrong}</strong>
              </p>
            </motion.div>
          </div>

          {/* Big visual - dual phones on rocks */}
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
                  src={phonesPairDark}
                  alt="Allygie restaurants and medications screens"
                  className="w-full h-auto select-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
              <p className="text-xs uppercase tracking-[0.25em] mt-5 text-muted-foreground">
                {t.productCaption}
              </p>
            </div>
          </motion.div>

          {/* The semantic color story - the most distinctive design decision */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-12">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-xs uppercase tracking-[0.3em] mb-6" style={{ color: ALLYGIE_RED }}>
                {t.verdictLabel}
              </p>
              <h3
                className="text-3xl lg:text-4xl text-foreground tracking-tight leading-tight mb-6 max-w-3xl"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)' }}
              >
                {t.verdictTitle}
              </h3>
              <p className="text-base lg:text-lg text-muted-foreground leading-relaxed max-w-3xl">
                {t.verdictBody}
              </p>
            </motion.div>
          </div>

          {/* NOT GOOD detail - the dramatic moment */}
          <motion.div
            className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.0, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2">
              <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: ALLYGIE_BLACK }}>
                <img
                  src={notGoodDetail}
                  alt="Allygie NOT GOOD verdict screen with home screen"
                  className="w-full h-auto select-none"
                  draggable={false}
                  loading="lazy"
                />
              </div>
              <p className="text-xs uppercase tracking-[0.25em] mt-5 text-muted-foreground">
                {t.verdictCaption}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* ============================================================ */}
      {/* SECTION 03 - LIVE PROTOTYPE (interactive)                    */}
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
                <p className="text-xs uppercase tracking-[0.35em]" style={{ color: ALLYGIE_RED }}>
                  {t.protoLabel}
                </p>
                <span
                  className="text-[10px] uppercase tracking-[0.25em] px-2.5 py-1 rounded-full"
                  style={{
                    color: ALLYGIE_RED,
                    backgroundColor: `${ALLYGIE_RED}15`,
                    border: `1px solid ${ALLYGIE_RED}30`,
                  }}
                >
                  {t.protoBadge}
                </span>
              </div>
              <h2
                className="text-5xl lg:text-7xl text-foreground tracking-tight leading-[1.0] max-w-5xl mb-8"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.03em' }}
              >
                {t.protoTitle} <em style={{ fontFamily: 'var(--font-accent)', color: ALLYGIE_RED }}>{t.protoTitleAccent}</em>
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
              {/* Browser chrome wrapper */}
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

                {/* The iframe itself - taller aspect for mobile-portrait prototype */}
                <div className="relative" style={{ aspectRatio: '16/11', backgroundColor: ALLYGIE_BLACK }}>
                  <iframe
                    src={FIGMA_EMBED_URL}
                    title="Allygie Interactive Prototype"
                    className="absolute inset-0 w-full h-full"
                    allowFullScreen
                    loading="lazy"
                    style={{ border: 0 }}
                  />
                </div>
              </div>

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
              <p className="text-xs uppercase tracking-[0.35em] mb-6" style={{ color: ALLYGIE_RED }}>
                {t.outcomeLabel}
              </p>
              <h3
                className="text-3xl lg:text-5xl text-foreground tracking-tight leading-tight mb-8 max-w-3xl"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)' }}
              >
                {t.outcomeTitle}
              </h3>
              <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                {t.outcomeBody} <strong className="text-foreground">{t.outcomeBodyStrong}</strong>.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* NEXT PROJECT */}
      <NextProject next="infinity-pets" />
    </div>
  );
}
