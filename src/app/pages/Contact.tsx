import { motion } from 'motion/react';
import { useLang } from '../components/LangProvider';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useTheme } from '../components/ThemeProvider';
import contactHero from '../../assets/brand/contact-hero.png';
import { Mail, Instagram, Linkedin, Facebook, ArrowUpRight } from 'lucide-react';

const EASE = [0.23, 1, 0.32, 1] as const;

function getContacts(t: ReturnType<typeof useLang>['t']) {
  return [
    {
      icon: Mail,
      label: 'Email',
      handle: 'studio.tomarbeli@gmail.com',
      href: 'mailto:studio.tomarbeli@gmail.com',
      cta: t.contact.ctaSendMessage,
    },
    {
      icon: Instagram,
      label: 'Instagram',
      handle: '@studio.tomarbeli',
      href: 'https://instagram.com/studio.tomarbeli',
      cta: t.contact.ctaFollowAlong,
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      handle: 'Tom Tsadok Arbeli',
      href: 'https://linkedin.com/in/tomarbeli',
      cta: t.contact.ctaConnect,
    },
    {
      icon: Facebook,
      label: 'Facebook',
      handle: 'Tom Arbeli',
      href: 'https://facebook.com',
      cta: t.contact.ctaSayHi,
    },
  ];
}

export function Contact() {
  const { t, isHe } = useLang();
  useDocumentTitle(t.nav.contact);
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const contacts = getContacts(t);

  return (
    <div>
      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section className="relative min-h-[80vh] flex items-end overflow-hidden">

        {/* Background image */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${contactHero})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center center',
          }}
        />

        {/* Side gradient - mirrors to sit behind the text in each language */}
        <div
          className="absolute inset-0"
          style={{
            background: isDark
              ? `linear-gradient(${isHe ? 270 : 90}deg, rgba(33,33,33,0.92) 0%, rgba(33,33,33,0.72) 28%, rgba(33,33,33,0.30) 52%, transparent 78%)`
              : `linear-gradient(${isHe ? 270 : 90}deg, rgba(249,249,249,0.92) 0%, rgba(249,249,249,0.72) 28%, rgba(249,249,249,0.30) 52%, transparent 78%)`,
          }}
        />

        {/* Bottom fade */}
        <div
          className="absolute inset-x-0 bottom-0 h-1/3"
          style={{ background: 'linear-gradient(180deg, transparent 0%, var(--background) 100%)' }}
        />

        {/* Text */}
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
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } } }}
                className="text-xs uppercase tracking-[0.35em] mb-8"
                style={{ color: 'var(--blurple-main)', fontFamily: 'var(--font-interface)', fontWeight: 'var(--font-weight-medium)' }}
              >
                {t.contact.eyebrow}
              </motion.p>

              <motion.h1
                variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } } }}
                className="text-6xl lg:text-8xl tracking-tight leading-[0.95] mb-10"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', color: isDark ? '#FFFFFF' : 'var(--neutral-black)' }}
              >
                {t.contact.h1a}<br />
                {t.contact.h1b}{' '}
                <em className="not-italic" style={{ fontFamily: 'var(--font-accent)', color: 'var(--primary)' }}>
                  {t.contact.h1c}<br />{t.contact.h1d}
                </em>
              </motion.h1>

              <motion.p
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } } }}
                className="text-xl lg:text-2xl leading-relaxed max-w-xl"
                style={{ color: isDark ? 'rgba(255,255,255,0.75)' : 'var(--neutral-40)' }}
              >
                {t.contact.sub}
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CONTACT GRID ──────────────────────────────────────────────── */}
      <section className="px-4 md:px-6 py-24 lg:py-32" style={{ background: 'var(--background)' }}>
        <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">

          {/* Left - Statement */}
          <motion.div
            className="col-span-4 md:col-span-3 lg:col-span-5 lg:col-start-2 mb-16 md:mb-0"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <p
              className="text-xs uppercase tracking-[0.3em] mb-6"
              style={{ color: 'var(--muted-foreground)' }}
            >
              {t.contact.studioLabel}
            </p>
            <h2
              className="text-3xl lg:text-4xl leading-[1.1] mb-6"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', color: 'var(--foreground)' }}
            >
              {t.contact.studioSubPrefix}
              <em className="not-italic" style={{ fontFamily: 'var(--font-accent)', color: 'var(--primary)' }}>
                {t.contact.studioSubAccent}
              </em>
            </h2>
            <p
              className="text-base leading-relaxed"
              style={{ color: 'var(--muted-foreground)' }}
            >
              {t.contact.location}
            </p>
          </motion.div>

          {/* Right - Contact cards */}
          <div className="col-span-4 md:col-span-5 lg:col-span-7 lg:col-start-9 flex flex-col gap-3">
            {contacts.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
                  className="group flex items-center justify-between px-6 py-5 rounded-2xl border transition-all duration-300"
                  style={{
                    background: 'var(--card)',
                    borderColor: 'var(--border)',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'var(--primary)';
                    (e.currentTarget as HTMLElement).style.background = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(89,101,242,0.04)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
                    (e.currentTarget as HTMLElement).style.background = 'var(--card)';
                  }}
                >
                  {/* Icon + text */}
                  <div className="flex items-center gap-4 min-w-0">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300"
                      style={{ background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(89,101,242,0.08)' }}
                    >
                      <Icon size={18} style={{ color: 'var(--primary)' }} />
                    </div>
                    <div className="min-w-0">
                      <p
                        className="text-xs uppercase tracking-[0.2em] mb-0.5"
                        style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-interface)' }}
                      >
                        {item.label}
                      </p>
                      <p
                        className="text-base font-medium truncate"
                        style={{ color: 'var(--foreground)', fontFamily: 'var(--font-interface)' }}
                      >
                        {item.handle}
                      </p>
                    </div>
                  </div>

                  {/* CTA arrow - icon always visible on touch/mobile (text hidden below sm to avoid crowding), full CTA reveals on hover for desktop */}
                  <div className="flex items-center gap-2 flex-shrink-0 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-200">
                    <span
                      className="text-sm hidden sm:inline"
                      style={{ color: 'var(--primary)', fontFamily: 'var(--font-interface)' }}
                    >
                      {item.cta}
                    </span>
                    <ArrowUpRight size={15} style={{ color: 'var(--primary)', transform: isHe ? 'scaleX(-1)' : 'none' }} />
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ────────────────────────────────────────────────── */}
      <section
        className="px-4 md:px-6 py-20 lg:py-28 border-t"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
          <motion.div
            className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div>
              <p
                className="text-2xl lg:text-3xl leading-snug"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', color: 'var(--foreground)' }}
              >
                {t.contact.ready}
              </p>
              <p className="text-base mt-2" style={{ color: 'var(--muted-foreground)' }}>
                {t.contact.readySub}
              </p>
            </div>
            <a
              href="mailto:studio.tomarbeli@gmail.com"
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-full font-medium text-base transition-all duration-300 hover:gap-4"
              style={{
                background: 'var(--primary)',
                color: isDark ? 'var(--primary-fg)' : '#FFFFFF',
                fontFamily: 'var(--font-interface)',
              }}
            >
              {t.contact.ctaEmail}
              <ArrowUpRight size={16} style={{ transform: isHe ? 'scaleX(-1)' : 'none' }} />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
