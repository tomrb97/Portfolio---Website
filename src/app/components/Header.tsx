import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, User, Layers, Mail, ArrowUpRight } from 'lucide-react';
import staAlt from '../../assets/brand/sta-alt.png';
import staWordmark from '../../assets/brand/sta-wordmark.png';
import { useTheme } from './ThemeProvider';
import { useLang } from './LangProvider';
import { ThemeToggle } from './ThemeToggle';
import { LangToggle } from './LangToggle';

export function Header() {
  const [hidden, setHidden] = useState(false);      // auto-hide on scroll down
  const [scrolled, setScrolled] = useState(false);  // shrink + intensify glass after scroll
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);
  const location = useLocation();
  const { t, isHe } = useLang();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  // Glass surface adapts to theme
  const glassBg = isDark
    ? (scrolled ? 'rgba(42, 42, 45, 0.74)' : 'rgba(42, 42, 45, 0.58)')
    : (scrolled ? 'rgba(255, 255, 255, 0.55)' : 'rgba(255, 255, 255, 0.4)');
  const glassBorder = isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(255, 255, 255, 0.6)';
  const glassDivider = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)';
  const glassInset = isDark ? 'inset 0 1px 1px rgba(255,255,255,0.08)' : 'inset 0 1px 1px rgba(255,255,255,0.7)';

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;

      // Shrink / intensify glass once scrolled past a threshold
      setScrolled(y > 40);

      // Auto-hide: hide when scrolling down (past 120px), show when scrolling up
      if (y > 120 && y > lastScrollY.current) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastScrollY.current = y;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const navLinks = [
    { to: '/work', label: t.nav.portfolio, icon: Briefcase },
    { to: '/services', label: t.nav.services, icon: Layers },
    { to: '/about', label: t.nav.about, icon: User },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* ===================== DESKTOP - floating glass pill ===================== */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 hidden md:flex justify-center pointer-events-none"
        initial={{ y: 0 }}
        animate={{ y: hidden ? -120 : 0 }}
        transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
      >
        <motion.div
          className="pointer-events-auto mt-4 lg:mt-5"
          animate={{
            scale: scrolled ? 0.97 : 1,
          }}
          transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        >
          <div
            className="flex items-center gap-2 lg:gap-3 rounded-full transition-all duration-500"
            style={{
              paddingTop: scrolled ? '8px' : '10px',
              paddingBottom: scrolled ? '8px' : '10px',
              paddingInlineStart: scrolled ? '18px' : '22px',
              paddingInlineEnd: scrolled ? '8px' : '10px',
              backgroundColor: glassBg,
              backdropFilter: 'blur(20px) saturate(180%)',
              WebkitBackdropFilter: 'blur(20px) saturate(180%)',
              border: glassBorder,
              boxShadow: scrolled
                ? `0 8px 32px rgba(0, 0, 0, 0.10), ${glassInset}`
                : `0 4px 24px rgba(0, 0, 0, 0.06), ${glassInset}`,
            }}
          >
            {/* Logo - expands to icon + studio name on hover */}
            <Link
              to="/"
              className="group flex items-center"
              aria-label="Studio Tom Arbeli - Home"
              style={{ borderInlineEnd: `1px solid ${glassDivider}`, paddingInlineEnd: '10px', marginInlineEnd: '2px' }}
            >
              <img
                src={staAlt}
                alt="Studio Tom Arbeli"
                className="w-auto select-none transition-all duration-500"
                style={{ height: scrolled ? '28px' : '34px', filter: isDark ? 'brightness(0) invert(1)' : 'none' }}
                draggable={false}
              />
              <span
                className="overflow-hidden flex items-center max-w-0 opacity-0 group-hover:max-w-[260px] group-hover:opacity-100"
                style={{
                  marginInlineStart: 0,
                  transition:
                    'max-width 0.55s cubic-bezier(0.23,1,0.32,1), opacity 0.4s ease, margin-inline-start 0.55s cubic-bezier(0.23,1,0.32,1)',
                  ...(typeof window !== 'undefined' && document.querySelector('.group:hover') ? { marginInlineStart: '10px' } : {}),
                }}
              >
                {isHe ? (
                  // Hebrew wordmark - text placeholder until PNG asset is provided
                  // TODO: Replace with <img src={staWordmarkHe} ...> when Tom provides the file
                  <span
                    style={{
                      fontFamily: 'var(--font-interface)',
                      fontWeight: '600',
                      fontSize: scrolled ? '14px' : '18px',
                      letterSpacing: '0.04em',
                      color: isDark ? 'rgba(255,255,255,0.9)' : 'rgba(0,0,0,0.85)',
                      whiteSpace: 'nowrap',
                      marginInlineStart: '10px',
                    }}
                  >
                    סטודיו טום ארבלי
                  </span>
                ) : (
                  <img
                    src={staWordmark}
                    alt=""
                    className="w-auto max-w-none select-none transition-all duration-500"
                    style={{ height: scrolled ? '11px' : '13px', filter: isDark ? 'brightness(0) invert(1)' : 'none', marginInlineStart: '10px' }}
                    draggable={false}
                  />
                )}
              </span>
            </Link>

            {/* Nav links with icons */}
            <nav className="flex items-center gap-0.5 lg:gap-1">
              {navLinks.map(({ to, label, icon: Icon }) => {
                const active = isActive(to);
                return (
                  <Link
                    key={to}
                    to={to}
                    className="relative flex items-center gap-1.5 px-3 lg:px-4 py-2 rounded-full text-sm transition-all duration-300 group"
                    style={{
                      fontFamily: 'var(--font-interface)',
                      fontWeight: 'var(--font-weight-medium)',
                      color: active ? 'var(--primary-foreground)' : 'var(--neutral-40)',
                    }}
                  >
                    {/* Active pill background */}
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-full"
                        style={{ backgroundColor: 'var(--blurple-main)' }}
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <Icon
                      className="relative z-10 w-3.5 h-3.5 transition-transform group-hover:scale-110"
                      strokeWidth={2.2}
                      style={{ color: active ? 'var(--primary-foreground)' : 'var(--neutral-40)' }}
                    />
                    <span
                      className="relative z-10 transition-colors"
                      style={{ color: active ? 'var(--primary-foreground)' : undefined }}
                      onMouseEnter={(e) => { if (!active) e.currentTarget.style.color = 'var(--neutral-black)'; }}
                      onMouseLeave={(e) => { if (!active) e.currentTarget.style.color = ''; }}
                    >
                      {label}
                    </span>
                  </Link>
                );
              })}
            </nav>

            {/* Theme toggle */}
            <LangToggle />
            <ThemeToggle size={scrolled ? 34 : 38} />

            {/* CTA */}
            <Link
              to="/contact"
              className="flex items-center gap-1.5 rounded-full text-sm transition-all duration-300 hover:gap-2.5"
              style={{
                fontFamily: 'var(--font-interface)',
                fontWeight: 'var(--font-weight-medium)',
                backgroundColor: 'var(--neutral-black)',
                color: 'var(--neutral-white)',
                padding: scrolled ? '8px 16px' : '10px 18px',
              }}
            >
              <span>{t.nav.cta}</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.2} style={{ transform: isHe ? 'scaleX(-1)' : 'none' }} />
            </Link>
          </div>
        </motion.div>
      </motion.header>

      {/* ===================== MOBILE - glass pill ===================== */}
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 md:hidden px-4 pointer-events-none"
        initial={{ y: 0 }}
        animate={{ y: hidden && !menuOpen ? -120 : 0 }}
        transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
      >
        <div
          className="pointer-events-auto mt-3 rounded-3xl transition-all duration-500"
          style={{
            backgroundColor: isDark ? 'rgba(42, 42, 45, 0.74)' : 'rgba(255, 255, 255, 0.55)',
            backdropFilter: 'blur(20px) saturate(180%)',
            WebkitBackdropFilter: 'blur(20px) saturate(180%)',
            border: glassBorder,
            boxShadow: `0 8px 32px rgba(0, 0, 0, 0.10), ${glassInset}`,
          }}
        >
          <div className="flex items-center justify-between px-4 py-3">
            <Link to="/" aria-label="Studio Tom Arbeli - Home">
              <img src={staAlt} alt="Studio Tom Arbeli" className="h-8 w-auto select-none" draggable={false} style={{ filter: isDark ? 'brightness(0) invert(1)' : 'none' }} />
            </Link>

            <div className="flex items-center gap-2">
                <LangToggle />
                <ThemeToggle size={36} />
              <button
                className="relative w-9 h-9 flex-shrink-0"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
              >
                <span
                  className="absolute left-1/2 top-1/2 w-5 h-px transition-transform duration-300"
                  style={{
                    backgroundColor: 'var(--neutral-black)',
                    transform: menuOpen ? 'translate(-50%, -50%) rotate(45deg)' : 'translate(-50%, -50%) translateY(-6px)',
                  }}
                />
                <span
                  className="absolute left-1/2 top-1/2 w-5 h-px transition-opacity duration-300"
                  style={{
                    backgroundColor: 'var(--neutral-black)',
                    transform: 'translate(-50%, -50%)',
                    opacity: menuOpen ? 0 : 1,
                  }}
                />
                <span
                  className="absolute left-1/2 top-1/2 w-5 h-px transition-transform duration-300"
                  style={{
                    backgroundColor: 'var(--neutral-black)',
                    transform: menuOpen ? 'translate(-50%, -50%) rotate(-45deg)' : 'translate(-50%, -50%) translateY(6px)',
                  }}
                />
              </button>
            </div>
          </div>

          {/* Mobile dropdown */}
          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                className="overflow-hidden px-4 pb-5"
              >
                <div className="flex flex-col gap-1 pt-2" style={{ borderTop: '1px solid rgba(0,0,0,0.08)' }}>
                  {navLinks.map(({ to, label, icon: Icon }) => {
                    const active = isActive(to);
                    return (
                      <Link
                        key={to}
                        to={to}
                        className="flex items-center gap-3 px-3 py-3 rounded-xl text-lg transition-colors"
                        style={{
                          fontFamily: 'var(--font-interface)',
                          fontWeight: 'var(--font-weight-medium)',
                          color: active ? 'var(--primary-foreground)' : 'var(--neutral-black)',
                          backgroundColor: active ? 'var(--blurple-main)' : 'transparent',
                        }}
                      >
                        <Icon className="w-4 h-4" strokeWidth={2.2} />
                        {label}
                      </Link>
                    );
                  })}
                  <Link
                    to="/contact"
                    className="flex items-center justify-center gap-2 mt-3 px-4 py-3.5 rounded-xl text-base"
                    style={{
                      fontFamily: 'var(--font-interface)',
                      fontWeight: 'var(--font-weight-medium)',
                      backgroundColor: 'var(--neutral-black)',
                      color: 'var(--neutral-white)',
                    }}
                  >
                    Let's Talk
                    <ArrowUpRight className="w-4 h-4" strokeWidth={2.2} />
                  </Link>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </motion.header>
    </>
  );
}
