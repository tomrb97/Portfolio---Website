import { motion } from 'motion/react';
import { useLang } from '../components/LangProvider';
import { useTheme } from '../components/ThemeProvider';
import { PrimaryButton } from '../components/PrimaryButton';
import { SecondaryButton } from '../components/SecondaryButton';
import { ProjectCard } from '../components/ProjectCard';
import { Marquee } from '../components/Marquee';
import { MethodSection } from '../components/MethodSection';
import { projects } from '../data/projectsData';
import heroLogoVideo from '../../assets/brand/hero-logo.mp4';
import heroHeadlineEnLight from '../../assets/brand/hero-headline-en-light.svg';
import heroHeadlineEnDark from '../../assets/brand/hero-headline-en-dark.svg';
import heroHeadlineHeLight from '../../assets/brand/hero-headline-he-light.svg';
import heroHeadlineHeDark from '../../assets/brand/hero-headline-he-dark.svg';

import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function Home() {
  const { t, isHe } = useLang();
  useDocumentTitle(isHe ? 'עיצוב שאנשים באמת מרגישים' : 'Design that people actually feel');
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const heroHeadlineSrc = isHe
    ? (isDark ? heroHeadlineHeDark : heroHeadlineHeLight)
    : (isDark ? heroHeadlineEnDark : heroHeadlineEnLight);
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } }
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] } }
  };

  const revealVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] } }
  };

  return (
    <div className="relative overflow-hidden">

      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen overflow-hidden flex items-center">

        {/* Full-bleed video - positioned so the logo sits in the right half */}
        <div
          className="absolute inset-0 z-0"
          aria-hidden
          style={{
            /* shift the video: right side in EN, left side in HE */
            display: 'flex',
            alignItems: 'center',
            justifyContent: isHe ? 'flex-start' : 'flex-end',
            overflow: 'hidden',
          }}
        >
          <video
            ref={(el) => {
              if (!el) return;
              el.muted = true;
              el.loop = true;
              el.playsInline = true;
              const tryPlay = () => el.play().catch(() => setTimeout(tryPlay, 80));
              if (el.readyState >= 2) {
                tryPlay();
              } else {
                el.addEventListener('loadeddata', tryPlay, { once: true });
                el.addEventListener('canplay', tryPlay, { once: true });
              }
            }}
            src={heroLogoVideo}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            style={{
              height: '100%',
              width: 'auto',
              minWidth: '130%',
              objectFit: 'cover',
              marginRight: isHe ? '0' : '-15%',
              marginLeft: isHe ? '-15%' : '0',
              transform: isHe ? 'scaleX(-1)' : 'none',
              opacity: 1,
            }}
          />
        </div>

        {/* Subtle overlay so text is comfortably readable */}
        <div className="absolute inset-0 z-[1] hero-video-overlay" />

        {/* Text content */}
        <div className="relative z-10 w-full px-4 md:px-6 pt-32 pb-24 lg:pt-40 lg:pb-32">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-6 lg:gap-3">
            <div className="col-span-4 md:col-span-5 lg:col-span-7 lg:col-start-2">

              {/* Hero headline - designed headline graphic (per language + theme) */}
              <motion.div
                className="mb-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
              >
                <img
                  src={heroHeadlineSrc}
                  alt={t.home.heroTitle}
                  className="w-full h-auto select-none"
                  draggable={false}
                />
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-xl lg:text-2xl mb-10 leading-relaxed"
                style={{ fontFamily: 'var(--font-interface)', fontWeight: 'var(--font-weight-normal)', color: 'var(--neutral-40)' }}
              >
                {t.home.sub}
              </motion.p>


            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          <span className="text-xs uppercase tracking-widest" style={{ color: 'var(--neutral-30)' }}>Scroll</span>
          <motion.div
            className="w-px h-12 origin-top"
            style={{ background: 'linear-gradient(to bottom, var(--neutral-30), transparent)' }}
            animate={{ scaleY: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </section>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="relative z-10"
      >
        <Marquee />
      </motion.div>

      <section className="py-24 lg:py-32 bg-card border-t relative z-10" style={{borderColor: 'var(--neutral-20)'}}>
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <motion.div 
              className="col-span-4 md:col-span-6 md:col-start-2 lg:col-span-10 lg:col-start-4 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="text-xl lg:text-3xl mb-10 leading-relaxed" style={{fontFamily: 'var(--font-interface)', fontWeight: 'var(--font-weight-normal)', color: 'var(--neutral-black)'}}>
                <span style={{color: 'var(--neutral-40)'}}>{t.home.aboutIntro}</span>{isHe ? <br /> : ' '}
                {isHe
                  ? t.home.aboutBody.split('\n').map((line, i) => (
                      <span key={i}>{i > 0 && <br />}{line}</span>
                    ))
                  : t.home.aboutBody}
              </p>
              <SecondaryButton to="/about">{t.home.aboutCTA}</SecondaryButton>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="relative z-10">
        <MethodSection />
      </div>

      <section className="py-24 lg:py-32 bg-card relative z-10">
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-16">
            <motion.div 
              className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2 flex flex-col md:flex-row md:items-end justify-between gap-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
              }}
            >
              <div>
                <motion.h2 variants={revealVariants} className="text-4xl lg:text-6xl mb-4" style={{fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.01em', color: 'var(--neutral-black)'}}>{t.home.selectedWork}</motion.h2>
                <motion.p variants={revealVariants} className="text-lg lg:text-xl leading-relaxed max-w-xl" style={{fontFamily: 'var(--font-interface)', fontWeight: 'var(--font-weight-normal)', color: 'var(--neutral-40)'}}>
                  {t.home.selectedWorkSub}
                </motion.p>
              </div>
              <motion.div variants={revealVariants} className="hidden md:block">
                <SecondaryButton to="/work">{t.home.viewAll}</SecondaryButton>
              </motion.div>
            </motion.div>
          </div>
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-6 lg:gap-8">
            {projects.slice(0, 4).map((project, index) => (
              <motion.div 
                key={project.slug} 
                className="col-span-4 md:col-span-4 lg:col-span-8"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: index * 0.12, ease: [0.23, 1, 0.32, 1] }}
              >
                <ProjectCard {...project} />
              </motion.div>
            ))}
          </div>
          <div className="mt-12 md:hidden">
            <SecondaryButton to="/work">{t.home.viewAll}</SecondaryButton>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-background relative z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--blurple-main)] opacity-[0.03] rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--green-main)] opacity-[0.02] rounded-full blur-3xl translate-y-1/3 -translate-x-1/3" />
        
        <div className="w-full px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <motion.div 
              className="col-span-4 md:col-span-6 md:col-start-2 lg:col-span-10 lg:col-start-4 text-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
              }}
            >
              <motion.h2 variants={revealVariants} className="text-4xl lg:text-6xl mb-8 leading-[1.15]" style={{fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.01em', color: 'var(--neutral-black)'}}>
                {t.home.contactTitle}
              </motion.h2>
              <motion.p variants={revealVariants} className="text-xl lg:text-2xl mb-12" style={{fontFamily: 'var(--font-accent)', color: 'var(--primary)'}}>
                {t.home.contactSub}
              </motion.p>
              <motion.div variants={revealVariants}>
                <PrimaryButton to="/contact">{t.home.contactCTA || "Let's Talk"}</PrimaryButton>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}