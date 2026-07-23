import { Link } from 'react-router';
import { motion } from 'motion/react';
import { useLang } from './LangProvider';

interface BackToWorkProps {
  /** text/arrow color - light heroes pass a dark color, dark heroes use the white default */
  color?: string;
  className?: string;
}

/**
 * Consistent "Back to Work" affordance for every project hero.
 * Animates in with the hero's stagger (hidden/visible variants).
 */
export function BackToWork({ color = 'rgba(255,255,255,0.85)', className = 'mb-8' }: BackToWorkProps) {
  const { t, isHe } = useLang();
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] } },
      }}
    >
      <Link
        to="/work"
        className={`group text-sm tracking-wide inline-flex items-center gap-2 transition-opacity hover:opacity-70 ${className}`}
        style={{ color }}
      >
        <span
          className={`inline-block transition-transform duration-300 ${isHe ? 'group-hover:translate-x-1' : 'group-hover:-translate-x-1'}`}
          style={{ transform: isHe ? 'scaleX(-1)' : 'none' }}
        >
          ←
        </span>
        {t.nav.backToWork}
      </Link>
    </motion.div>
  );
}
