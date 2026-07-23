import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import staFull from '../../assets/brand/sta-full.png';
import { useTheme } from './ThemeProvider';

export function LoadingScreen() {
  const [show, setShow] = useState(true);
  const { theme } = useTheme();

  useEffect(() => {
    // Show loading screen briefly on first load only
    const timer = setTimeout(() => setShow(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center"
          style={{ backgroundColor: 'var(--neutral-white)' }}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="flex flex-col items-center gap-10"
          >
            {/* STA Full logo - rotating continuously */}
            <motion.img
              src={staFull}
              alt="Studio Tom Arbeli"
              className="w-[180px] h-[180px] lg:w-[220px] lg:h-[220px] select-none"
              draggable={false}
              animate={{ rotate: 360 }}
              transition={{
                duration: 8,
                ease: 'linear',
                repeat: Infinity,
              }}
              style={{ filter: theme === 'dark' ? 'brightness(0) invert(1)' : 'none' }}
            />

            {/* Subtle tagline */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-xs uppercase tracking-[0.35em]"
              style={{
                color: 'var(--neutral-30)',
                fontFamily: 'var(--font-interface)',
              }}
            >
              Designing Gut Feelings
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
