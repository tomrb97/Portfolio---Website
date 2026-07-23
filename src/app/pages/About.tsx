import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'motion/react';
import {
  Star, Package, Clock, RefreshCw, Layers, PenTool, Cpu, Zap,
  Heart, Globe, Lightbulb, Trophy, Printer, Smile, Frown, Flag,
  Sparkles, Crown, Target, Award, Repeat, GraduationCap,
  Coffee, MessageCircle, BadgeCheck, Users, Figma, Infinity, Quote,
} from 'lucide-react';
import { PrimaryButton } from '../components/PrimaryButton';
import { useLang } from '../components/LangProvider';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useIsBelowLg } from '../hooks/useIsBelowLg';
import tomPortrait from '../../assets/brand/tom-3d-portrait.jpg';
import tomMugshot  from '../../assets/brand/tom-mugshot.jpg';

// ── Chapter 1: People first ───────────────────────────────────────────────
import c1_hermon   from '../../assets/projects/go-long/campaign/hermon-landscape.jpg';
import c1_p1       from '../../assets/projects/go-long/campaign/portrait-1.png';
import c1_meatbd   from '../../assets/projects/kobe-beef/campaign/lifestyle-meat-board.jpg';
import c1_window   from '../../assets/projects/kobe-beef/campaign/window-cover.jpg';
import c1_hero     from '../../assets/projects/kobe-beef/campaign/hero-concept.jpg';

// ── Bridge 1→2: unique images not used in chapters ───────────────────────
import b1_p2       from '../../assets/projects/go-long/campaign/portrait-2.png';
import b1_p3       from '../../assets/projects/go-long/campaign/portrait-3.png';
import b1_phones   from '../../assets/projects/allygie/mockups/phones-pair-dark.jpg';

// ── Chapter 2: Set goals ──────────────────────────────────────────────────
import c2_imac     from '../../assets/projects/braind/mockups/imac-asset-review.jpg';
import c2_laptop   from '../../assets/projects/braind/mockups/laptop-dashboard.jpg';
import c2_woman    from '../../assets/projects/braind/mockups/woman-generative.jpg';
import c2_bizcard  from '../../assets/projects/kobe-beef/products/business-cards.jpg';
import c2_flatlay  from '../../assets/projects/infinity-pets/lifestyle/flatlay-angled.jpg';

// ── Bridge 2→3: unique images ─────────────────────────────────────────────
import b2_flag     from '../../assets/projects/braind/mockups/flag-mockup.png';
import b2_man      from '../../assets/projects/braind/mockups/man-select-asset.jpg';
import b2_lineup   from '../../assets/projects/infinity-pets/lifestyle/lineup.jpg';

// ── Chapter 3: Do business with love ─────────────────────────────────────
import c3_green    from '../../assets/projects/infinity-pets/lifestyle/green-tea.jpg';
import c3_peach    from '../../assets/projects/infinity-pets/lifestyle/peach.jpg';
import c3_trio     from '../../assets/projects/infinity-pets/lifestyle/trio-podium.jpg';
import c3_sign     from '../../assets/projects/lookin/products/storefront-sign.jpg';
import c3_lookin   from '../../assets/projects/lookin/products/parking-billboard.jpg';

const EASE = [0.23, 1, 0.32, 1] as const;

function isCenterZone(x: number) {
  return x > 22 && x < 76;
}

// Layout type
type PhotoLayout = { x: number; yStart: number; w: number; rot: number; speed: number };

const layouts: PhotoLayout[][] = [
  // Chapter 1 - images start at ~50-120vh, scroll up naturally over 180vh
  [
    { x:  1, yStart: 55,  w: 310, rot: -1.5, speed: 55 },
    { x:  3, yStart: 95,  w: 270, rot:  2.0, speed: 70 },
    { x: 77, yStart: 52,  w: 280, rot:  1.8, speed: 62 },
    { x: 75, yStart: 98,  w: 250, rot: -1.2, speed: 48 },
    { x: 35, yStart: 112, w: 240, rot:  0.8, speed: 80 },
  ],
  // Chapter 2
  [
    { x:  0, yStart: 54,  w: 340, rot: -0.8, speed: 60 },
    { x: 68, yStart: 48,  w: 260, rot:  2.5, speed: 45 },
    { x: 79, yStart: 95,  w: 230, rot: -2.0, speed: 75 },
    { x:  8, yStart: 102, w: 290, rot:  1.2, speed: 52 },
    { x: 42, yStart: 115, w: 210, rot: -1.5, speed: 85 },
  ],
  // Chapter 3
  [
    { x:  2, yStart: 50,  w: 260, rot:  3.0, speed: 58 },
    { x: 74, yStart: 60,  w: 300, rot: -1.8, speed: 65 },
    { x:  6, yStart: 100, w: 280, rot: -2.5, speed: 78 },
    { x: 76, yStart: 97,  w: 240, rot:  2.2, speed: 50 },
    { x: 52, yStart: 112, w: 220, rot:  1.0, speed: 82 },
  ],
];

// Bridge layouts - 3 images that scroll during the dead zone between chapters
const bridgeLayouts: PhotoLayout[][] = [
  // Bridge 1→2
  [
    { x:  4, yStart: 20,  w: 290, rot: -2.0, speed: 72 },
    { x: 70, yStart: 35,  w: 260, rot:  1.5, speed: 60 },
    { x: 38, yStart: 55,  w: 240, rot:  0.8, speed: 85 },
  ],
  // Bridge 2→3
  [
    { x:  6, yStart: 15,  w: 310, rot:  2.2, speed: 65 },
    { x: 72, yStart: 28,  w: 250, rot: -1.8, speed: 78 },
    { x: 35, yStart: 50,  w: 230, rot: -0.5, speed: 90 },
  ],
];

const chapterImages = [
  [c1_hermon, c1_hero, c1_p1, c1_meatbd, c1_window],
  [c2_imac, c2_laptop, c2_woman, c2_bizcard, c2_flatlay],
  [c3_green, c3_peach, c3_trio, c3_sign, c3_lookin],
];

const bridgeImages = [
  [b1_p2, b1_p3, b1_phones],
  [b2_flag, b2_man, b2_lineup],
];

// Chapter text content comes from translations.about.chapters

// ── Single floating photo ─────────────────────────────────────────────────
// Text container sits roughly at 35vh-75vh of the sticky viewport.
// We track each image's current y position (in vh) and fade it exactly
// when its bounding box overlaps that zone.
const TEXT_TOP_VH  = 30;   // top of text block (vh from sticky top)
const TEXT_BOT_VH  = 78;   // bottom of text block

function FloatPhoto({
  src, layout, containerRef,
}: {
  src: string;
  layout: PhotoLayout;
  containerRef: React.RefObject<HTMLDivElement>;
  // dockProgress no longer needed - each photo self-calculates overlap
  dockProgress?: ReturnType<typeof useTransform>;
}) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Current y offset in vh (same formula as before)
  const yVh = useTransform(
    scrollYProgress, [0, 1],
    [layout.yStart, layout.yStart - layout.speed * 1.6]
  );
  // Convert to spring for smooth motion
  const yVhSpring = useSpring(yVh, { stiffness: 38, damping: 16, restDelta: 0.001 });
  // Translate back to CSS vh string for positioning
  const ySpring = useTransform(yVhSpring, v => `${v}vh`);

  // Image height estimate in vh: width px → aspect ratio ~0.7 → height px → convert to vh
  // We approximate: image is ~layout.w px wide, aspect ~0.68 → height ~layout.w*0.68 px
  // At 1440px viewport width, 1px ≈ 0.069vh. So imageHeightVh ≈ layout.w * 0.68 * 0.069
  const imgHeightVh = layout.w * 0.68 * (100 / 1440);

  const isBelowLg = useIsBelowLg();

  // isOverlapping: imageTop < TEXT_BOT and imageBottom > TEXT_TOP
  const opacityRaw = useTransform(yVhSpring, (curY: number) => {
    const imgTop    = curY;
    const imgBottom = curY + imgHeightVh;

    const overlaps = imgTop < TEXT_BOT_VH && imgBottom > TEXT_TOP_VH;

    // Desktop: only fade images whose x puts them in or near the text column (center
    // zone) - side images (far left/right) never overlap the narrow text block.
    // Mobile: the column is effectively the whole width, so every image should dock -
    // apply the fade to all of them regardless of x position.
    const inTextColumn = isBelowLg ? true : (layout.x > 15 && layout.x < 85);

    if (!overlaps || !inTextColumn) return 1;

    // How deep is the overlap? 0=just touching, 1=fully inside
    const overlapDepth = Math.min(
      (TEXT_BOT_VH - imgTop) / imgHeightVh,
      (imgBottom - TEXT_TOP_VH) / imgHeightVh,
      1
    );
    // Map overlap depth → opacity: 0.12 at full overlap, 1 at no overlap
    return 1 - overlapDepth * 0.88;
  });
  const opacitySpring = useSpring(opacityRaw, { stiffness: 55, damping: 22 });

  return (
    <motion.div
      style={{
        position: 'absolute',
        left: `${layout.x}vw`,
        top: 0,
        translateY: ySpring,
        opacity: opacitySpring,
        width: layout.w,
        rotate: layout.rot,
        borderRadius: 14,
        overflow: 'hidden',
        boxShadow: '0 12px 44px rgba(0,0,0,0.22)',
        zIndex: 0,
      }}
    >
      <img src={src} alt="" draggable={false}
        style={{ display: 'block', width: '100%', height: 'auto' }}
        className="select-none" />
    </motion.div>
  );
}

// ── Bridge section: scrolling images between chapters ────────────────────
function BridgeSection({ images, layouts: bLayouts }: { images: string[]; layouts: PhotoLayout[] }) {
  const ref = useRef<HTMLDivElement>(null!);
  return (
    <div ref={ref} style={{ height: '80vh' }} className="relative overflow-hidden">
      {images.map((src, i) => (
        <FloatPhoto key={i} src={src} layout={bLayouts[i]} containerRef={ref} />
      ))}
    </div>
  );
}

// ── One chapter ───────────────────────────────────────────────────────────
function Chapter({ chapter, images, layout, index, totalChapters }: {
  chapter: { eyebrow: string; headline: string; body: string };
  images: string[];
  layout: PhotoLayout[];
  index: number;
  totalChapters: number;
}) {
  const ref = useRef<HTMLDivElement>(null!);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  const textOpacity = useTransform(scrollYProgress, [0, 0.7, 0.92], [1, 1, 0]);
  const textOpacitySpring = useSpring(textOpacity, { stiffness: 70, damping: 25 });

  return (
    <div ref={ref} style={{ height: '180vh' }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center" style={{ paddingTop: '72px' }}>
        {/* Gallery - each photo self-manages opacity based on text overlap */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
          {images.map((src, i) => (
            <FloatPhoto key={i} src={src} layout={layout[i]} containerRef={ref} />
          ))}
        </div>
        {/* Text */}
        <motion.div style={{ opacity: textOpacitySpring }}
          className="relative z-10 text-center px-6 max-w-xl mx-auto">
          <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, ease: EASE }}
            className="text-xs uppercase tracking-[0.35em] mb-6"
            style={{ color: 'var(--blurple-main)', fontFamily: 'var(--font-interface)' }}>
            {chapter.eyebrow}
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.06, ease: EASE }}
            className="text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.05] mb-8 whitespace-pre-line"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', color: 'var(--foreground)' }}>
            {chapter.headline}
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.16, ease: EASE }}
            className="text-lg leading-relaxed max-w-lg mx-auto"
            style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-interface)' }}>
            {chapter.body}
          </motion.p>
          <div className="flex items-center justify-center gap-3 mt-10" aria-hidden>
            {Array.from({ length: totalChapters }).map((_, ci) => (
              <span key={ci} className="block rounded-full transition-all duration-500"
                style={{ width: ci === index ? 20 : 6, height: 6,
                  backgroundColor: ci === index ? 'var(--blurple-main)' : 'var(--neutral-20)' }} />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// ── Mugshot full-screen transition ────────────────────────────────────────
function MugshotSection() {
  const ref = useRef<HTMLDivElement>(null!);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yRaw    = useTransform(scrollYProgress, [0, 0.55, 1], ['100vh', '0vh', '-12vh']);
  const scaleRaw = useTransform(scrollYProgress, [0, 0.55, 1], [1.08, 1, 1]);
  const ySpring = useSpring(yRaw,    { stiffness: 32, damping: 20 });
  const scSpring = useSpring(scaleRaw, { stiffness: 32, damping: 20 });

  return (
    <div ref={ref} style={{ height: '200vh' }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div style={{ position: 'absolute', inset: 0, translateY: ySpring, scale: scSpring }}>
          <img src={tomMugshot} alt="Tom Arbeli" draggable={false}
            style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
            className="select-none" />
          {/* Bottom gradient fade - only in dark mode (class-based) */}
          <div className="mugshot-fade" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '35%' }} />
        </motion.div>
      </div>
    </div>
  );
}

// ── Stats ─────────────────────────────────────────────────────────────────
const statIcons = [GraduationCap, BadgeCheck, Figma, MessageCircle, Infinity, Cpu, Coffee, Users];

// ── Spider chart data - 6 params, Print replaces Range ───────────────────
const spiderValues = [0.95, 1.0, 0.88, 0.97, 0.82, 0.90]; // Brand Strategy, Visual Design, UX/Product, Client Service, Delivery Speed, Print

function SpiderChart({ labels }: { labels: readonly string[] }) {
  const { isHe } = useLang();
  const cx = 200, cy = 200, r = 140;
  const n = spiderValues.length;

  function polarToXY(angle: number, radius: number) {
    const rad = (angle - 90) * (Math.PI / 180);
    return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
  }

  const angles = spiderValues.map((_, i) => (360 / n) * i);
  const rings = [0.25, 0.5, 0.75, 1.0];
  const dataPoints = spiderValues.map((v, i) => polarToXY(angles[i], r * v));
  const dataPath = dataPoints.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ') + ' Z';

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 400 400" width="340" height="340" style={{ overflow: 'visible' }}>
        {rings.map((ring, ri) => {
          const pts = angles.map(a => polarToXY(a, r * ring));
          const path = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ') + ' Z';
          return (
            <path key={ri} d={path} fill="none" stroke="var(--border)"
              strokeWidth={ri === rings.length - 1 ? 1 : 0.75} />
          );
        })}
        {angles.map((angle, i) => {
          const outer = polarToXY(angle, r);
          return <line key={i} x1={cx} y1={cy} x2={outer.x} y2={outer.y} stroke="var(--border)" strokeWidth={1} />;
        })}
        <path d={dataPath}
          fill="rgba(89, 101, 242, 0.10)" stroke="var(--primary)"
          strokeWidth={2} strokeLinejoin="round" strokeOpacity={0.6} />
        {dataPoints.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={4}
            fill="var(--primary)" stroke="var(--background)" strokeWidth={1.5} />
        ))}
        {labels.map((label, i) => {
          const labelR = r + 30;
          const pos = polarToXY(angles[i], labelR);
          // Text growth direction flips between LTR and RTL: for RTL, 'start' extends
          // leftward and 'end' extends rightward from the anchor point (opposite of LTR),
          // so the start/end assignment must be mirrored to keep labels pointing away
          // from the chart instead of collapsing back onto it.
          const isLeftSide = pos.x < cx - 10;
          const isRightSide = pos.x > cx + 10;
          const textAnchor = isLeftSide
            ? (isHe ? 'start' : 'end')
            : isRightSide
              ? (isHe ? 'end' : 'start')
              : 'middle';
          return (
            <text key={i} x={pos.x} y={pos.y + 4}
              textAnchor={textAnchor} direction={isHe ? 'rtl' : 'ltr'}
              fill="var(--muted-foreground)" fillOpacity={0.7}
              fontSize="11" fontFamily="var(--font-interface)" letterSpacing={isHe ? '0' : '0.06em'}
              style={{ textTransform: isHe ? 'none' : 'uppercase' }}>
              {label}
            </text>
          );
        })}
      </svg>
    </div>
  );
}

// ── Star with sparkle burst on hover ───────────────────────────────────────
const sparkleBurst = [
  { x: -16, y: -12, delay: 0 },
  { x: 14, y: -16, delay: 0.05 },
  { x: -12, y: 14, delay: 0.1 },
  { x: 16, y: 12, delay: 0.08 },
  { x: 2, y: -20, delay: 0.03 },
  { x: -2, y: 18, delay: 0.13 },
];

function SparkleStar({ tooltip }: { tooltip: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <span
      className="group relative inline-flex cursor-default"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => setHovered(h => !h)}
    >
      <Star size={26} strokeWidth={1.75} fill="var(--primary)" style={{ color: 'var(--primary)' }} />
      <AnimatePresence>
        {hovered && sparkleBurst.map((s, i) => (
          <motion.span
            key={i}
            className="pointer-events-none absolute"
            style={{ left: '50%', top: '50%', color: 'var(--primary)', marginLeft: -5, marginTop: -5 }}
            initial={{ opacity: 0, x: 0, y: 0, scale: 0.3, rotate: 0 }}
            animate={{ opacity: [0, 1, 0], x: s.x, y: s.y, scale: 1, rotate: 90 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, delay: s.delay, ease: 'easeOut' }}
          >
            <Sparkles size={10} />
          </motion.span>
        ))}
      </AnimatePresence>
      <span
        className={`pointer-events-none absolute bottom-full left-1/2 mb-2 whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs transition-opacity duration-200 group-hover:opacity-100 normal-case ${hovered ? 'opacity-100' : 'opacity-0'}`}
        style={{
          transform: 'translateX(-50%)',
          backgroundColor: 'var(--foreground)',
          color: 'var(--background)',
          fontFamily: 'var(--font-interface)',
          letterSpacing: 'normal',
          zIndex: 10,
        }}
      >
        {tooltip}
      </span>
    </span>
  );
}

// ── Level badge - small gaming-HUD style pill ──────────────────────────────
function LevelBadge({ label, value, tooltip }: { label: string; value: string; tooltip: string }) {
  const [tapped, setTapped] = useState(false);
  return (
    <span className="group relative inline-flex cursor-default" onClick={() => setTapped(v => !v)}>
      <span
        className="inline-flex items-center rounded-md px-2 py-1 text-xs leading-none normal-case"
        style={{
          backgroundColor: 'var(--primary)',
          color: '#fff',
          fontFamily: 'var(--font-interface)',
          fontWeight: 700,
          letterSpacing: '0.03em',
        }}
      >
        {label}&nbsp;{value}
      </span>
      <span
        className={`pointer-events-none absolute bottom-full left-1/2 mb-2 whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs transition-opacity duration-200 group-hover:opacity-100 normal-case ${tapped ? 'opacity-100' : 'opacity-0'}`}
        style={{
          transform: 'translateX(-50%)',
          backgroundColor: 'var(--foreground)',
          color: 'var(--background)',
          fontFamily: 'var(--font-interface)',
          letterSpacing: 'normal',
          zIndex: 10,
        }}
      >
        {tooltip}
      </span>
    </span>
  );
}

// ── Achievement chip - small unlocked-achievement pill ─────────────────────
const achievementIcons = { Trophy, Target, Award, Cpu } as const;

function AchievementChip({ icon, label, delay }: { icon: string; label: string; delay: number }) {
  const Icon = achievementIcons[icon as keyof typeof achievementIcons] ?? Trophy;
  return (
    <motion.div
      className="flex items-center gap-2 rounded-full px-3 py-2"
      style={{ border: '1px solid var(--border)', backgroundColor: 'var(--card)' }}
      initial={{ opacity: 0, y: 10, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: EASE }}
    >
      <Icon size={13} strokeWidth={1.75} style={{ color: 'var(--primary)' }} />
      <span
        className="text-[11px] whitespace-nowrap normal-case"
        style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-interface)' }}
      >
        {label}
      </span>
    </motion.div>
  );
}

// ── Record board - UFC-style H/S/F scoreboard with hover tooltips ─────────
const recordIcons = { H: Smile, S: Frown, R: Repeat } as const;

function RecordBoard({ record, undefeatedLabel }: { record: readonly { key: string; value: string; label: string }[]; undefeatedLabel: string }) {
  return (
    <div
      className="flex items-stretch rounded-xl"
      style={{ border: '1px solid var(--border)' }}
    >
      {record.map((stat, i) => {
        const Icon = recordIcons[stat.key as keyof typeof recordIcons] ?? Star;
        const isFirst = i === 0;
        const isLast = i === record.length - 1;
        const isUndefeated = stat.key === 'S' && stat.value === '0';
        return (
          <div
            key={stat.key}
            tabIndex={0}
            className={`group relative flex flex-col items-center justify-center px-4 py-2.5 lg:px-5 lg:py-3 cursor-default outline-none ${isFirst ? 'rounded-s-xl' : ''} ${isLast ? 'rounded-e-xl' : ''}`}
            style={{
              borderInlineStart: isFirst ? 'none' : '1px solid var(--border)',
            }}
          >
            {/* Undefeated badge - shown when sad-client count is zero */}
            {isUndefeated && (
              <div
                className="absolute flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[9px] uppercase normal-case"
                style={{
                  top: 0,
                  left: '50%',
                  transform: 'translate(-50%, -135%)',
                  backgroundColor: 'var(--primary)',
                  color: '#fff',
                  fontFamily: 'var(--font-interface)',
                  fontWeight: 700,
                  letterSpacing: '0.03em',
                }}
              >
                <Crown size={9} strokeWidth={2} />
                {undefeatedLabel}
              </div>
            )}
            {/* Tooltip - shows on hover (desktop) or tap/focus (touch) */}
            <div
              className="pointer-events-none absolute bottom-full left-1/2 mb-2 whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus:opacity-100"
              style={{
                transform: 'translateX(-50%)',
                backgroundColor: 'var(--foreground)',
                color: 'var(--background)',
                fontFamily: 'var(--font-interface)',
                zIndex: 10,
              }}
            >
              {stat.label}
            </div>
            <Icon size={15} strokeWidth={1.75} className="mb-1.5" style={{ color: 'var(--muted-foreground)', opacity: 0.55 }} />
            <div
              className="flex items-baseline gap-1 leading-none"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)' }}
            >
              <span className="text-base lg:text-lg" style={{ color: 'var(--primary)' }}>{stat.key}</span>
              <span className="text-base lg:text-lg" style={{ color: 'var(--foreground)' }}>{stat.value}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── XP bar - animated fill representing client satisfaction ───────────────
function XPBar({ label, percent, hint }: { label: string; percent: number; hint?: string }) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] uppercase tracking-[0.25em]"
          style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-interface)' }}>
          {label}
        </span>
        <span className="text-[10px]"
          style={{ color: 'var(--primary)', fontFamily: 'var(--font-interface)', fontWeight: 700 }}>
          {percent}%
        </span>
      </div>
      <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--border)' }}>
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: 'var(--primary)' }}
          initial={{ width: 0 }}
          whileInView={{ width: `${percent}%` }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
        />
      </div>
      {hint && (
        <p className="text-[10px] mt-2 normal-case"
          style={{ color: 'var(--muted-foreground)', opacity: 0.65, fontFamily: 'var(--font-interface)' }}>
          {hint}
        </p>
      )}
    </div>
  );
}

// ── Single stat card - sparkles on hover for the headline satisfaction stat ─
function StatCard({ param, value, detail, Icon, delay, sparkle }: {
  param: string; value: string; detail: string; Icon: typeof Star; delay: number; sparkle?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: EASE }}
      className="relative py-10 px-7 transition-colors duration-300 stat-card"
      onMouseEnter={() => sparkle && setHovered(true)}
      onMouseLeave={() => sparkle && setHovered(false)}
    >
      <Icon size={18} strokeWidth={1.5} className="text-muted-foreground" style={{ opacity: 0.4, marginBottom: '20px' }} />
      <div className="text-xs uppercase tracking-[0.2em] mb-3 leading-none text-muted-foreground"
        style={{ fontFamily: 'var(--font-interface)' }}>
        {param}
      </div>
      <div className="relative inline-block text-3xl lg:text-4xl tracking-tight leading-tight mb-3"
        style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', color: 'var(--primary)' }}>
        {value}
        {sparkle && (
          <AnimatePresence>
            {hovered && sparkleBurst.map((s, i) => (
              <motion.span
                key={i}
                className="pointer-events-none absolute"
                style={{ left: '50%', top: '50%', color: 'var(--primary)', marginLeft: -5, marginTop: -5 }}
                initial={{ opacity: 0, x: 0, y: 0, scale: 0.3, rotate: 0 }}
                animate={{ opacity: [0, 1, 0], x: s.x * 1.6, y: s.y * 1.6, scale: 1, rotate: 90 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, delay: s.delay, ease: 'easeOut' }}
              >
                <Sparkles size={11} />
              </motion.span>
            ))}
          </AnimatePresence>
        )}
      </div>
      <div className="text-xs leading-relaxed text-muted-foreground"
        style={{ fontFamily: 'var(--font-interface)', opacity: 0.7 }}>
        {detail}
      </div>
    </motion.div>
  );
}

// ── Testimonial card ────────────────────────────────────────────────────────
function TestimonialCard({ quote, name, role, delay }: { quote: string; name: string; role: string; delay: number }) {
  return (
    <motion.div
      className="p-8 lg:p-10 h-full flex flex-col"
      style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      <Quote size={22} strokeWidth={1.5} style={{ color: 'var(--primary)', opacity: 0.5 }} className="mb-5" />
      <p className="text-base lg:text-lg leading-relaxed mb-6 flex-1"
        style={{ color: 'var(--foreground)', fontFamily: 'var(--font-interface)' }}>
        {quote}
      </p>
      <div>
        <p className="text-sm" style={{ color: 'var(--foreground)', fontWeight: 700, fontFamily: 'var(--font-interface)' }}>
          {name}
        </p>
        <p className="text-xs mt-0.5" style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-interface)' }}>
          {role}
        </p>
      </div>
    </motion.div>
  );
}

// ── Expertise lists ───────────────────────────────────────────────────────
const abilityIcons = [Lightbulb, PenTool, Layers, Package, Globe];
const industryIcons = [Cpu, Heart, Package, Star, Trophy];

// ── Page ──────────────────────────────────────────────────────────────────
export function About() {
  const { t } = useLang();
  useDocumentTitle(t.nav.about);
  return (
    <div>
      {/* PARALLAX HERO - 3 chapters, each 180vh */}
      <div className="bg-background" style={{ paddingTop: '80px' }}>
        <Chapter chapter={t.about.chapters[0]} images={chapterImages[0]} layout={layouts[0]} index={0} totalChapters={3} />
        <Chapter chapter={t.about.chapters[1]} images={chapterImages[1]} layout={layouts[1]} index={1} totalChapters={3} />
        <Chapter chapter={t.about.chapters[2]} images={chapterImages[2]} layout={layouts[2]} index={2} totalChapters={3} />
      </div>

      {/* MUGSHOT TRANSITION */}
      <MugshotSection />

      {/* STATS + STUDIO INTRO - theme-aware */}
      <section style={{ backgroundColor: 'var(--card)' }}>

        {/* Studio intro */}
        <div className="w-full px-4 md:px-6 pt-10 pb-16 lg:pt-14 lg:pb-20 border-b" style={{ borderColor: 'var(--border)' }}>
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 items-stretch min-h-[420px]">
            <div className="col-span-4 md:col-span-5 lg:col-span-7 lg:col-start-2">
              <motion.p initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6, ease: EASE }}
                className="text-xs uppercase tracking-[0.35em] mb-8"
                style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-interface)' }}>
                {t.about.studioLabel}
              </motion.p>
              {/* FIX: 2-line heading - max-w-sm forces break after "people" */}
              <motion.h1 initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.9, delay: 0.08, ease: EASE }}
                className="text-5xl lg:text-6xl tracking-tight mb-10"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', color: 'var(--foreground)', lineHeight: 1.05 }}>
                {t.about.studioTitle}<br />
                <em className="not-italic" style={{ fontFamily: 'var(--font-accent)', color: 'var(--primary)' }}>
                  {t.about.studioTitleAccent}
                </em>
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
                className="text-lg lg:text-xl leading-relaxed max-w-lg"
                style={{ color: 'var(--muted-foreground)' }}>
                {t.about.studioBody}
              </motion.p>
            </div>
            {/* Portrait - full height, flush right, top and bottom of container */}
            <motion.div initial={{ opacity: 0, x: 30, scale: 0.97 }} whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: '-80px' }} transition={{ duration: 1.1, delay: 0.15, ease: EASE }}
              className="col-span-4 md:col-span-3 lg:col-span-5 lg:col-start-11 hidden md:flex items-stretch justify-end self-stretch">
              <img src={tomPortrait} alt="Tom Arbeli" draggable={false}
                className="w-full select-none object-cover object-top"
                style={{ maxWidth: '380px', minHeight: '100%', display: 'block' }} />
            </motion.div>
          </div>
        </div>

        {/* Career stats header */}
        <div className="w-full px-4 md:px-6 pt-16 pb-10">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2">
              <p className="text-xs uppercase tracking-[0.4em] mb-3"
                style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-interface)' }}>
                {t.about.careerLabel}
              </p>
              <div className="flex items-center flex-wrap gap-5">
                <h2 className="flex items-center gap-3 text-4xl lg:text-5xl tracking-tight"
                  style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', color: 'var(--foreground)', letterSpacing: '-0.02em' }}>
                  <LevelBadge label={t.about.levelLabel} value={t.about.levelValue} tooltip={t.about.levelTooltip} />
                  <SparkleStar tooltip={t.about.starTooltip} />
                  {t.about.name}
                </h2>
                <RecordBoard record={t.about.record} undefeatedLabel={t.about.undefeatedBadge} />
                <div className="flex items-center flex-wrap gap-2 ms-auto">
                  {t.about.achievements.map((a, i) => (
                    <AchievementChip key={a.label} icon={a.icon} label={a.label} delay={i * 0.1} />
                  ))}
                </div>
              </div>
              <p className="text-xs uppercase tracking-widest mt-4"
                style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-interface)' }}>
                {t.about.role}
              </p>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2 mt-8">
              <XPBar label={t.about.xpLabel} percent={100} hint={t.about.nextLevelHint} />
            </div>
          </div>
        </div>

        {/* Stats grid - FIX: theme-aware card bg */}
        <div className="w-full px-4 md:px-6 pb-16">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2">
              {/* gap-px trick: outer bg = border color, inner bg = card color per theme */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-px" style={{ backgroundColor: 'var(--border)' }}>
                {t.about.stats.map(({ param, value, detail }, i) => {
                  const Icon = statIcons[i];
                  return (
                    <StatCard
                      key={param}
                      param={param}
                      value={value}
                      detail={detail}
                      Icon={Icon}
                      delay={(i % 4) * 0.07}
                      sparkle={i === 0}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="w-full px-4 md:px-6 pb-24 lg:pb-32 border-t" style={{ borderColor: 'var(--border)' }}>
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2">
              <p className="text-xs uppercase tracking-[0.4em] pt-16 mb-10"
                style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-interface)' }}>
                {t.about.testimonialsLabel}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {t.about.testimonials.map((item, i) => (
                  <TestimonialCard
                    key={item.name}
                    quote={item.quote}
                    name={item.name}
                    role={item.role}
                    delay={(i % 2) * 0.08}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Spider chart + Expertise */}
        <div className="w-full px-4 md:px-6 pb-24 lg:pb-32 border-t" style={{ borderColor: 'var(--border)' }}>
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2">
              <div className="pt-16 pb-14">
                <p className="text-xs uppercase tracking-[0.4em] mb-3"
                  style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-interface)' }}>
                  {t.about.expertiseLabel}
                </p>
                <h2 className="text-3xl lg:text-4xl tracking-tight mb-4"
                  style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', color: 'var(--foreground)', letterSpacing: '-0.02em' }}>
                  {t.about.expertiseTitle}
                </h2>
                <p className="text-sm" style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-interface)', maxWidth: '340px', lineHeight: 1.6 }}>
                  {t.about.expertiseSub}
                </p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.8, ease: EASE }}
                  className="flex flex-col items-center lg:items-start">
                  <SpiderChart labels={t.about.spiderLabels} />
                  <p className="text-xs mt-4 text-center lg:text-left"
                    style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-interface)', letterSpacing: '0.04em', opacity: 0.5 }}>
                    {t.about.radarCaption}
                  </p>
                </motion.div>
                <div className="grid grid-cols-2 gap-8 lg:gap-10">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] mb-8"
                      style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-interface)' }}>
                      {t.about.disciplinesLabel}
                    </p>
                    <ul className="space-y-5">
                      {t.about.disciplines.map((label, i) => {
                        const Icon = abilityIcons[i];
                        return (
                        <motion.li key={label}
                          initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, ease: EASE }}
                          className="flex items-start gap-3">
                          <Icon size={14} strokeWidth={1.5} className="text-muted-foreground" style={{ marginTop: '3px', flexShrink: 0 }} />
                          <span className="text-sm leading-snug"
                            style={{ color: 'var(--foreground)', fontFamily: 'var(--font-interface)' }}>
                            {label}
                          </span>
                        </motion.li>
                        );
                      })}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] mb-8"
                      style={{ color: 'var(--muted-foreground)', fontFamily: 'var(--font-interface)' }}>
                      {t.about.industriesLabel}
                    </p>
                    <ul className="space-y-5">
                      {t.about.industries.map((label, i) => {
                        const Icon = industryIcons[i];
                        return (
                        <motion.li key={label}
                          initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, ease: EASE }}
                          className="flex items-start gap-3">
                          <Icon size={14} strokeWidth={1.5} className="text-muted-foreground" style={{ marginTop: '3px', flexShrink: 0 }} />
                          <span className="text-sm leading-snug"
                            style={{ color: 'var(--foreground)', fontFamily: 'var(--font-interface)' }}>
                            {label}
                          </span>
                        </motion.li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32 border-t" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--background)' }}>
        <div className="w-full px-4 md:px-6">
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
            <div className="col-span-4 md:col-span-8 lg:col-span-10 lg:col-start-4 text-center">
              <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7, ease: EASE }}
                className="text-4xl lg:text-5xl tracking-tight mb-6"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', color: 'var(--foreground)' }}>
                {t.about.ctaTitle}
              </motion.h2>
              <motion.p initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
                className="text-xl text-muted-foreground mb-12">
                {t.about.ctaSub}
              </motion.p>
              <PrimaryButton to="/contact">{t.about.ctaButton}</PrimaryButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
