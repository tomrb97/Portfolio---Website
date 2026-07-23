import { motion, AnimatePresence } from 'motion/react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from './ThemeProvider';

interface ThemeToggleProps {
  /** visual size of the round button in px */
  size?: number;
  /** force a glass style for placement on translucent surfaces */
  variant?: 'solid' | 'ghost';
}

export function ThemeToggle({ size = 38, variant = 'ghost' }: ThemeToggleProps) {
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className="relative flex items-center justify-center rounded-full transition-all duration-300 hover:scale-105 active:scale-95"
      style={{
        width: size,
        height: size,
        backgroundColor: variant === 'solid' ? 'var(--card)' : 'transparent',
        border: '1px solid var(--border)',
        color: 'var(--neutral-40)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = 'var(--neutral-black)';
        e.currentTarget.style.borderColor = 'var(--neutral-30)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = 'var(--neutral-40)';
        e.currentTarget.style.borderColor = 'var(--border)';
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="moon"
            initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="flex"
          >
            <Moon className="w-[18px] h-[18px]" strokeWidth={2} />
          </motion.span>
        ) : (
          <motion.span
            key="sun"
            initial={{ opacity: 0, rotate: 90, scale: 0.5 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: -90, scale: 0.5 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="flex"
          >
            <Sun className="w-[18px] h-[18px]" strokeWidth={2} />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
