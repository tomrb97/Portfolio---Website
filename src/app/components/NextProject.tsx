import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { useLang } from './LangProvider';

// Wordmarks - official brand lockups
import goLongWordmark from '../../assets/projects/go-long/go-long-wordmark.png';
import lookinWordmark from '../../assets/projects/lookin/lookin-wordmark.png';
import kobeWordmark from '../../assets/projects/kobe-beef/brand/logo-wordmark.png';
import braindWordmark from '../../assets/projects/braind/brand/wordmark-dark.png';
import allygieWordmark from '../../assets/projects/allygie/brand/wordmark-dark.png';
import infinityPetsWordmark from '../../assets/projects/infinity-pets/brand/wordmark-horizontal.png';

type ProjectKey = 'go-long' | 'lookin' | 'kobe-beef' | 'braind' | 'allygie' | 'infinity-pets';

interface ProjectMeta {
  slug: string;
  wordmark?: string;
  // when there's no wordmark file, show the project name as text
  textFallback?: string;
  subtitle: string;
  subtitleHe: string;
  heightClass: string;
  // CSS filters that keep the wordmark legible per theme
  lightFilter?: string;
  darkFilter?: string;
}

// Default: dark monochrome wordmark -> stays dark in light, flips white in dark.
const FLIP_WHITE = 'brightness(0) invert(1)';

const projectMeta: Record<ProjectKey, ProjectMeta> = {
  'go-long': {
    slug: 'go-long',
    wordmark: goLongWordmark,
    subtitle: 'Premium Outdoor · Brand Identity',
    subtitleHe: 'אאוטדור פרימיום · זהות מותג',
    heightClass: 'h-10 lg:h-14',
    lightFilter: 'none',
    darkFilter: FLIP_WHITE,
  },
  'lookin': {
    slug: 'lookin',
    wordmark: lookinWordmark,
    subtitle: 'Advertising Agency · Brand Identity',
    subtitleHe: 'משרד פרסום · זהות מותג',
    heightClass: 'h-9 lg:h-12',
    lightFilter: 'none',
    darkFilter: FLIP_WHITE,
  },
  'kobe-beef': {
    slug: 'kobe-beef',
    wordmark: kobeWordmark,
    subtitle: 'Premium Butcher · Brand Identity',
    subtitleHe: 'אטליז פרימיום · זהות מותג',
    heightClass: 'h-12 lg:h-16',
    // cream wordmark: darken to near-black in light so it reads, keep cream in dark
    lightFilter: 'brightness(0)',
    darkFilter: 'none',
  },
  'braind': {
    slug: 'braind',
    wordmark: braindWordmark,
    subtitle: 'AI SaaS · UX/UI · Brand',
    subtitleHe: 'AI SaaS · UX/UI · מותג',
    heightClass: 'h-8 lg:h-11',
    lightFilter: 'none',
    darkFilter: FLIP_WHITE,
  },
  'allygie': {
    slug: 'allygie',
    wordmark: allygieWordmark,
    subtitle: 'Mobile App · UX/UI · Health Tech',
    subtitleHe: 'אפליקציית מובייל · UX/UI · בריאות',
    heightClass: 'h-10 lg:h-14',
    lightFilter: 'none',
    darkFilter: FLIP_WHITE,
  },
  'infinity-pets': {
    slug: 'infinity-pets',
    wordmark: infinityPetsWordmark,
    subtitle: 'Pet Products · Brand Identity · Packaging',
    subtitleHe: 'מוצרי חיות מחמד · זהות מותג · אריזה',
    heightClass: 'h-7 lg:h-9',
    // magenta lockup reads on both backgrounds - leave it alone
    lightFilter: 'none',
    darkFilter: 'none',
  },
};

interface NextProjectProps {
  next: ProjectKey;
}

export function NextProject({ next }: NextProjectProps) {
  const meta = projectMeta[next];
  const { theme } = useTheme();
  const { isHe } = useLang();
  const wordmarkFilter = theme === 'dark' ? (meta.darkFilter ?? 'none') : (meta.lightFilter ?? 'none');

  return (
    <section className="border-t border-border bg-background py-20 lg:py-28">
      <div className="w-full px-4 md:px-6">
        <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3">
          <motion.div
            className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <p className="text-xs uppercase tracking-[0.35em] mb-10 text-muted-foreground">
              {isHe ? 'הפרויקט הבא' : 'Next Project'}
            </p>

            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
              {/* Wordmark + subtitle */}
              <div>
                <Link to={`/project/${meta.slug}`} className="inline-block group">
                  {meta.wordmark ? (
                    <img
                      src={meta.wordmark}
                      alt=""
                      className={`${meta.heightClass} w-auto select-none mb-5 transition-opacity group-hover:opacity-60`}
                      style={{ filter: wordmarkFilter }}
                      draggable={false}
                    />
                  ) : (
                    <h2
                      className="text-5xl lg:text-7xl tracking-tight mb-5 transition-opacity group-hover:opacity-60"
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 'var(--font-weight-medium)',
                        color: 'var(--neutral-black)',
                        letterSpacing: '-0.02em',
                      }}
                    >
                      {meta.textFallback}
                    </h2>
                  )}
                </Link>
                <p className="text-base text-muted-foreground">
                  {isHe ? meta.subtitleHe : meta.subtitle}
                </p>
              </div>

              {/* CTA button */}
              <Link
                to={`/project/${meta.slug}`}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full text-sm whitespace-nowrap transition-all duration-300 hover:gap-4 self-start lg:self-auto group"
                style={{
                  fontFamily: 'var(--font-interface)',
                  fontWeight: 'var(--font-weight-medium)',
                  backgroundColor: 'var(--blurple-main)',
                  color: '#FFFFFF',
                }}
              >
                <span>{isHe ? 'צפייה בפרויקט' : 'View Project'}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" strokeWidth={2.2} style={{ transform: isHe ? 'scaleX(-1)' : 'none' }} />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
