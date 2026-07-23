import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { PrimaryButton } from '../components/PrimaryButton';
import { useLang } from '../components/LangProvider';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useTheme } from '../components/ThemeProvider';

import servicesHero from '../../assets/brand/services-hero.png';
import restaurantWindow  from '../../assets/projects/kobe-beef/products/restaurant-window.jpg';
import businessCards     from '../../assets/projects/kobe-beef/products/business-cards.jpg';
import imacBraind        from '../../assets/projects/braind/mockups/imac-asset-review.jpg';
import phonesPair        from '../../assets/projects/allygie/mockups/phones-pair-dark.jpg';
import flatlayInfinity   from '../../assets/projects/infinity-pets/lifestyle/flatlay-angled.jpg';
import lookinBillboard   from '../../assets/projects/lookin/products/parking-billboard.jpg';
import goLongMaskPortrait from '../../assets/projects/go-long/campaign/portrait-1.png';
import lookinConvention  from '../../assets/projects/lookin/products/convention-screen.jpg';

// ── Static per-category metadata (color, images, project slugs) ───────────
// Language-independent; text content comes from translations.services.categories
const categoryMeta = [
  { id: 'brand', color: '#E3242C', services: [
    { image: restaurantWindow, project: 'kobe-beef' },
    { image: businessCards, project: 'kobe-beef' },
  ]},
  { id: 'uxui', color: '#5965F2', services: [
    { image: imacBraind, project: 'braind' },
    { image: phonesPair, project: 'allygie' },
  ]},
  { id: 'packaging', color: '#0AD69F', services: [
    { image: flatlayInfinity, project: 'infinity-pets' },
    { image: lookinBillboard, project: 'lookin' },
  ]},
  { id: 'creative', color: '#5965F2', services: [
    { image: goLongMaskPortrait, project: 'go-long' },
    { image: lookinConvention, project: 'lookin' },
  ]},
];

// ── Parallax image helper ─────────────────────────────────────────────────
function ParallaxImage({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const ySpring = useSpring(y, { stiffness: 80, damping: 30, restDelta: 0.001 });

  return (
    <div ref={ref} className="relative overflow-hidden rounded-xl w-full" style={{ aspectRatio: '4/3' }}>
      <motion.img
        src={src}
        alt={alt}
        className="absolute inset-0 w-full h-[116%] object-cover"
        style={{ y: ySpring, top: '-8%' }}
        draggable={false}
      />
    </div>
  );
}

// ── Parallax video helper ─────────────────────────────────────────────────
function ParallaxVideo({ src }: { src: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const ySpring = useSpring(y, { stiffness: 80, damping: 30, restDelta: 0.001 });

  return (
    <div ref={ref} className="relative overflow-hidden rounded-xl w-full bg-black" style={{ aspectRatio: '4/3' }}>
      <motion.video
        src={src}
        className="absolute inset-0 w-full h-[116%] object-cover"
        style={{ y: ySpring, top: '-8%' }}
        autoPlay
        loop
        muted
        playsInline
      />
    </div>
  );
}

// ── One service card ──────────────────────────────────────────────────────
function ServiceCard({
  title, desc, bullets, image, video, project, accent, ctaLabel,
}: {
  title: string; desc: string; bullets: string[]; image?: string; video?: string; project: string; accent: string; ctaLabel: string;
}) {
  return (
    <div className="py-16 lg:py-20 border-b border-border last:border-b-0">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        {/* Text side */}
        <div>
          <h3
            className="text-3xl lg:text-4xl mb-5 tracking-tight"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', color: 'var(--foreground)' }}
          >
            {title}
          </h3>
          <p className="text-base leading-relaxed text-muted-foreground mb-8 max-w-md">
            {desc}
          </p>
          <ul className="space-y-2.5 mb-10">
            {bullets.map((b) => (
              <li key={b} className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: accent }} />
                {b}
              </li>
            ))}
          </ul>
          <Link
            to={`/project/${project}`}
            className="inline-flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-60"
            style={{ fontFamily: 'var(--font-interface)', color: accent }}
          >
            {ctaLabel} <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        {/* Media side */}
        {video
          ? <ParallaxVideo src={video} />
          : image
            ? <ParallaxImage src={image} alt={title} />
            : null
        }
      </div>
    </div>
  );
}

// ── Category block (sticky label + scrolling services) ────────────────────
function CategoryBlock({ cat, meta }: {
  cat: { id: string; label: string; tagline: string; services: { title: string; desc: string; bullets: string[]; ctaLabel: string }[] };
  meta: typeof categoryMeta[number];
}) {
  return (
    <div className="relative flex flex-col lg:flex-row">
      {/* ── LEFT: sticky category label ───────────────── */}
      <div
        className="hidden lg:block flex-shrink-0"
        style={{ width: '280px' }}
      >
        <div className="sticky top-32 pb-8 pe-8">
          <div
            className="text-xs uppercase tracking-[0.35em] mb-4"
            style={{ color: meta.color, fontFamily: 'var(--font-interface)' }}
          >
            {cat.label}
          </div>
          <p
            className="text-3xl lg:text-4xl leading-tight tracking-tight"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', color: 'var(--foreground)' }}
          >
            {cat.tagline}
          </p>
          {/* vertical accent rule */}
          <div
            className="mt-8 w-px h-16 opacity-30"
            style={{ backgroundColor: meta.color }}
          />
        </div>
      </div>

      {/* ── MOBILE: inline category label ──────────────── */}
      <div className="lg:hidden pt-16 pb-6 border-t border-border">
        <div
          className="text-xs uppercase tracking-[0.35em] mb-3"
          style={{ color: meta.color, fontFamily: 'var(--font-interface)' }}
        >
          {cat.label}
        </div>
        <p
          className="text-3xl leading-tight tracking-tight"
          style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', color: 'var(--foreground)' }}
        >
          {cat.tagline}
        </p>
      </div>

      {/* ── RIGHT: scrolling service cards ─────────────── */}
      <div className="flex-1 lg:ps-16 lg:border-s border-border">
        {cat.services.map((s, i) => (
          <ServiceCard
            key={s.title}
            title={s.title}
            desc={s.desc}
            bullets={s.bullets}
            image={meta.services[i]?.image}
            project={meta.services[i]?.project ?? ''}
            accent={meta.color}
            ctaLabel={s.ctaLabel}
          />
        ))}
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────

// SVG-based per-letter hover - font swap with zero layout shift
// Each letter is a positioned SVG <text> object, not HTML - immune to font metrics reflow
function HoverLetters({ text, fontSize, isHe }: { text: string; fontSize: number; isHe: boolean }) {
  const FONT_DISPLAY = isHe ? "'Tel Aviv Modernist', sans-serif" : 'Satoshi Variable, Satoshi, sans-serif';
  const FONT_ACCENT  = isHe ? "'Handjet', serif" : 'OffBit, sans-serif';
  const LINE_H = fontSize * 0.92;

  // For RTL (Hebrew), reverse the character order before laying them out left-to-right.
  // Each glyph is drawn normally (not mirrored) - only the sequence order flips, which
  // is the standard trick for rendering RTL text through a manual LTR-positioned layout.
  const orderedText = isHe ? text.split('').reverse().join('') : text;

  // Measure char widths using canvas
  const [widths, setWidths] = React.useState<number[]>([]);
  React.useEffect(() => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;
    ctx.font = `500 ${fontSize}px ${FONT_DISPLAY}`;
    const ws = orderedText.split('').map(ch => {
      if (ch === ' ' || ch === ' ') return fontSize * 0.3;
      return ctx.measureText(isHe ? ch : ch.toUpperCase()).width;
    });
    setWidths(ws);
  }, [orderedText, fontSize, isHe]);

  if (!widths.length) return null;

  const totalWidth = widths.reduce((a, b) => a + b, 0) + fontSize * 0.5;
  const svgHeight  = LINE_H * 1.15;

  return (
    <svg
      width={totalWidth}
      height={svgHeight}
      style={{ overflow: 'visible', display: 'block', direction: 'ltr', unicodeBidi: 'bidi-override' }}
      dir="ltr"
      fontFamily={FONT_DISPLAY}
      fontWeight={500}
    >
      {(() => {
        let x = 0;
        return orderedText.split('').map((ch, i) => {
          const w   = widths[i] ?? 0;
          const cx  = x;
          x += w;
          if (ch === ' ' || ch === ' ') return null;
          return (
            <HoverSVGLetter
              key={i}
              char={isHe ? ch : ch.toUpperCase()}
              x={cx}
              y={LINE_H}
              fontSize={fontSize}
              fontDisplay={FONT_DISPLAY}
              fontAccent={FONT_ACCENT}
            />
          );
        });
      })()}
    </svg>
  );
}

function HoverSVGLetter({
  char, x, y, fontSize, fontDisplay, fontAccent,
}: {
  char: string; x: number; y: number; fontSize: number;
  fontDisplay: string; fontAccent: string;
}) {
  const [hovered, setHovered] = React.useState(false);

  return (
    <text
      x={x}
      y={y}
      fontSize={hovered ? fontSize * 1.06 : fontSize}
      fontFamily={hovered ? fontAccent : fontDisplay}
      fontStyle="normal"
      fontWeight={hovered ? 400 : 500}
      fill={hovered ? 'var(--blurple-main)' : 'var(--foreground)'}
      letterSpacing={hovered ? fontSize * 0.04 : 0}
      direction="ltr"
      style={{
        cursor: 'default',
        transition: 'fill 0.15s ease, font-size 0.18s cubic-bezier(0.23,1,0.32,1), letter-spacing 0.18s cubic-bezier(0.23,1,0.32,1)',
        transformOrigin: `${x}px ${y}px`,
        direction: 'ltr',
        unicodeBidi: 'bidi-override',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {char}
    </text>
  );
}

// Desktop hero - scroll-driven horizontal headline with per-letter hover, sticky until fully revealed
function ServicesHeroDesktop({ isDark, t }: { isDark: boolean; t: import('../i18n').Translations }) {
  const { isHe } = useLang();
  const containerRef = useRef<HTMLDivElement>(null);

  // Use raw scrollY pixels so we control exactly when the text finishes
  const { scrollY } = useScroll();

  // We need the text to travel ~320vw.
  // The sticky section starts at roughly scrollY=0 (top of page).
  // We give it 1200px of scroll budget to complete the journey.
  const [scrollStart, setScrollStart] = React.useState(0);
  const scrollEnd = scrollStart + 1200;

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => setScrollStart(el.getBoundingClientRect().top + window.scrollY);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const rawX = useTransform(scrollY, [scrollStart, scrollEnd], [0, isHe ? 390 : -390]);
  const springX = useSpring(rawX, { stiffness: 38, damping: 20 });
  const xVw = useTransform(springX, v => `${v}vw`);

  return (
    // height = navbar + 100vh sticky viewport + scroll budget
    <div ref={containerRef} style={{ height: 'calc(100vh + 1200px)' }}>

      {/* Inner: sticky viewport - stays in place while outer scrolls */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          paddingBottom: '5rem',
          paddingTop: '6rem',
          background: 'var(--background)',
          overflow: 'hidden',
        }}
      >
        {/* Eyebrow - fixed inside sticky */}
        <div className="px-4 md:px-6 mb-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2">
              <p
                className="text-xs uppercase tracking-[0.35em]"
                style={{ color: 'var(--blurple-main)', fontFamily: 'var(--font-interface)', fontWeight: 'var(--font-weight-medium)' }}
              >
                {t.services.eyebrow}
              </p>
            </div>
          </div>
        </div>

        {/* Scrolling headline */}
        <div className="w-full overflow-hidden mb-8 px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2">
              <motion.div
                style={{
                  x: xVw,
                  whiteSpace: 'nowrap',
                  willChange: 'transform',
                  fontSize: 'clamp(7rem, 19vw, 19rem)',
                  lineHeight: 0.92,
                  letterSpacing: '0.01em',
                  display: 'flex',
                  alignItems: 'baseline',
                  direction: isHe ? 'rtl' : 'ltr',
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
              >
                <HoverLetters text={t.services.headline} fontSize={Math.min(190, Math.max(112, window.innerWidth * 0.19))} isHe={isHe} />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Subtext - fixed inside sticky */}
        <div className="px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <div className="col-span-4 md:col-span-5 lg:col-span-6 lg:col-start-2">
              <p
                className="text-xl lg:text-2xl leading-relaxed"
                style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-interface)' }}
              >
                {t.services.sub}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Mobile hero - headline wraps naturally in the grid, no horizontal scroll
function ServicesHeroMobile({ t }: { t: import('../i18n').Translations }) {
  const { isHe } = useLang();

  return (
    <div style={{ background: 'var(--background)', paddingTop: '9rem', paddingBottom: '5rem' }}>
      {/* Eyebrow */}
      <div className="px-4 md:px-6 mb-6">
        <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
          <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2">
            <p
              className="text-xs uppercase tracking-[0.35em]"
              style={{ color: 'var(--blurple-main)', fontFamily: 'var(--font-interface)', fontWeight: 'var(--font-weight-medium)' }}
            >
              {t.services.eyebrow}
            </p>
          </div>
        </div>
      </div>

      {/* Headline - wraps naturally, no horizontal scroll */}
      <div className="w-full mb-8 px-4 md:px-6">
        <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
          <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2">
            <motion.h1
              style={{
                fontSize: 'clamp(2.75rem, 8vw, 7rem)',
                lineHeight: 1.02,
                letterSpacing: '-0.02em',
                fontFamily: 'var(--font-display)',
                fontWeight: 'var(--font-weight-medium)',
                color: 'var(--foreground)',
                direction: isHe ? 'rtl' : 'ltr',
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
            >
              {t.services.headline}
            </motion.h1>
          </div>
        </div>
      </div>

      {/* Subtext */}
      <div className="px-4 md:px-6">
        <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
          <div className="col-span-4 md:col-span-5 lg:col-span-6 lg:col-start-2">
            <p
              className="text-xl lg:text-2xl leading-relaxed"
              style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-interface)' }}
            >
              {t.services.sub}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}


export function Services() {
  const { t, isHe } = useLang();
  useDocumentTitle(t.nav.services);
  const { isDark } = useTheme();
  return (
    <div>
      {/* ── HERO ───────────────────────────────────────────────────── */}
      {/* Desktop: full scroll-driven headline with per-letter hover. Mobile: simple wrapped heading. */}
      <div className="hidden lg:block">
        <ServicesHeroDesktop isDark={isDark} t={t} />
      </div>
      <div className="lg:hidden">
        <ServicesHeroMobile t={t} />
      </div>

      {/* ── CATEGORY NAV ──────────────────────────────────────────────── */}
      <nav className="relative border-t border-b border-border bg-background">
        <div className="w-full px-4 md:px-6">
          <div className="flex items-center gap-1 py-3 overflow-x-auto scrollbar-none">
            {t.services.categories.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="flex-shrink-0 px-4 py-1.5 rounded-full text-xs uppercase tracking-widest transition-colors hover:opacity-80"
                style={{
                  fontFamily: 'var(--font-interface)',
                  color: 'var(--muted-foreground)',
                  border: '1px solid var(--border)',
                }}
              >
                {c.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* ── MAIN CONTENT: sticky-left + scroll-right ─────────────────── */}
      <section className="bg-background border-b border-border pt-12 lg:pt-16">
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2">
              {t.services.categories.map((cat, i) => (
                <div key={cat.id} id={cat.id} className="lg:mb-4">
                  <CategoryBlock cat={cat} meta={categoryMeta[i]} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PROCESS ───────────────────────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-card border-t border-border">
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-16">
            <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2">
              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground mb-4">{t.services.processLabel}</p>
              <h2
                className="text-4xl lg:text-5xl tracking-tight"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', color: 'var(--foreground)' }}
              >
                {t.services.processTitle}
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-6">
            {t.services.processSteps.map((step) => (
              <div key={step.n} className="col-span-4 md:col-span-4 lg:col-span-3 lg:col-start-auto first:lg:col-start-2">
                <div className="text-xs uppercase tracking-wider text-muted-foreground mb-3">{step.n}</div>
                <h3
                  className="text-2xl mb-4 tracking-tight"
                  style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', color: 'var(--foreground)' }}
                >
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <section className="py-24 lg:py-32 bg-background border-t border-border">
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <div className="col-span-4 md:col-span-8 lg:col-span-10 lg:col-start-4 text-center">
              <h2
                className="text-4xl lg:text-5xl tracking-tight mb-6"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', color: 'var(--foreground)' }}
              >
                {t.services.ctaTitle}
              </h2>
              <p className="text-xl text-muted-foreground mb-12">
                {t.services.ctaSub}
              </p>
              <PrimaryButton to="/contact">{t.services.ctaButton}</PrimaryButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
