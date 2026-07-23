import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ProjectCard } from '../components/ProjectCard';
import { projects } from '../data/projectsData';
import { useTheme } from '../components/ThemeProvider';
import { useLang } from '../components/LangProvider';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import workHeroArt from '../../assets/brand/work-hero-art.jpg';

const filterKeys = ['All', 'Brand Identity', 'UX/UI', 'Packaging', 'SaaS', 'Apps', 'Clothing'];

export function Work() {
  const [activeFilter, setActiveFilter] = useState('All');
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const { t, isHe } = useLang();
  useDocumentTitle(t.nav.portfolio);
  const filterLabels = t.work.filters; // same order/index as filterKeys

  const visibleProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.categories.includes(activeFilter));

  return (
    <div>
      {/* Header Section - Full-bleed cinematic with art background */}
      <section className="relative min-h-[80vh] lg:min-h-[88vh] flex items-end overflow-hidden">
        {/* Background image - full bleed, centered */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${workHeroArt})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center center',
          }}
        />

        {/* Side gradient for text legibility - mirrors to sit behind the text in each language */}
        <div
          className="absolute inset-0"
          style={{
            background: isDark
              ? `linear-gradient(${isHe ? 270 : 90}deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.62) 28%, rgba(0,0,0,0.25) 52%, transparent 78%)`
              : `linear-gradient(${isHe ? 270 : 90}deg, rgba(249,249,249,0.92) 0%, rgba(249,249,249,0.7) 25%, rgba(249,249,249,0.25) 50%, transparent 75%)`,
          }}
        />

        {/* Bottom fade for filter bar continuity */}
        <div
          className="absolute inset-x-0 bottom-0 h-1/3"
          style={{
            background: 'linear-gradient(180deg, transparent 0%, var(--background) 100%)',
          }}
        />

        {/* Content */}
        <div className="relative z-10 w-full px-4 md:px-6 pb-20 lg:pb-28 pt-32 lg:pt-40">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <motion.div
              className="col-span-4 md:col-span-8 lg:col-span-9 lg:col-start-2"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } }
              }}
            >
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] } }
                }}
                className="text-xs uppercase tracking-[0.35em] mb-8"
                style={{ color: 'var(--blurple-main)', fontFamily: 'var(--font-interface)', fontWeight: 'var(--font-weight-medium)' }}
              >
                {t.work.eyebrow}
              </motion.p>

              <motion.h1
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.23, 1, 0.32, 1] } }
                }}
                className="text-8xl md:text-[10rem] lg:text-[13rem] mb-10 leading-[1.0] tracking-tight"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 'var(--font-weight-medium)',
                  color: isDark ? '#FFFFFF' : 'var(--neutral-black)',
                  letterSpacing: '-0.02em',
                }}
              >
                {t.work.title}
              </motion.h1>

              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] } }
                }}
                className="text-xl lg:text-2xl leading-relaxed max-w-2xl"
                style={{ color: isDark ? 'rgba(255,255,255,0.82)' : 'var(--neutral-40)' }}
              >
                {t.work.sub}
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section
        className="py-8 border-y"
        style={{
          backgroundColor: 'var(--card)',
          borderColor: 'var(--neutral-20)',
        }}
      >
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <div className="col-span-4 md:col-span-8 lg:col-span-16">
              <div className="flex flex-wrap gap-2">
                {filterKeys.map((filterKey, i) => (
                  <button
                    key={filterKey}
                    onClick={() => setActiveFilter(filterKey)}
                    className="px-5 py-2.5 rounded-full text-xs tracking-wider transition-all duration-200 border"
                    style={{
                      backgroundColor: activeFilter === filterKey ? 'var(--blurple-main)' : 'transparent',
                      color: activeFilter === filterKey ? '#FFFFFF' : 'var(--neutral-40)',
                      borderColor: activeFilter === filterKey ? 'var(--blurple-main)' : 'var(--neutral-20)',
                      fontFamily: 'var(--font-interface)',
                      fontWeight: 'var(--font-weight-medium)',
                    }}
                    onMouseEnter={(e) => {
                      if (activeFilter !== filterKey) {
                        e.currentTarget.style.borderColor = 'var(--neutral-black)';
                        e.currentTarget.style.color = 'var(--neutral-black)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (activeFilter !== filterKey) {
                        e.currentTarget.style.borderColor = 'var(--neutral-20)';
                        e.currentTarget.style.color = 'var(--neutral-40)';
                      }
                    }}
                  >
                    {filterLabels[i]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="w-full px-4 md:px-6">
          <motion.div layout className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-6">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project) => (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                  className="col-span-4 md:col-span-4 lg:col-span-8"
                >
                  <ProjectCard {...project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {visibleProjects.length === 0 && (
            <p className="text-center text-muted-foreground py-16" style={{ fontFamily: 'var(--font-interface)' }}>
              {t.work.emptyState}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
