import { motion } from 'motion/react';
import { useLang } from './LangProvider';

const itemsEn = [
  "Brand Identity", "UX/UI", "Visual Systems", "Creative Direction", 
  "Strategy", "Packaging", "AI Visuals", "Brand Books", "Web Design"
];

const itemsHe = [
  "זהות מותג", "UX/UI", "מערכות ויזואליות", "כיוון יצירתי",
  "אסטרטגיה", "אריזות", "ויזואלים AI", "ספרי מותג", "עיצוב ווב"
];

export function Marquee() {
  const { isHe } = useLang();
  const items = isHe ? itemsHe : itemsEn;
  // RTL: scroll right-to-left means positive x direction
  const xAnim = isHe ? ["0%", "50%"] : ["0%", "-50%"];

  return (
    <div className="w-full overflow-hidden border-y bg-[var(--card)] relative py-4" style={{ borderColor: 'var(--neutral-20)' }}>
      {/* Soft gradient fade on edges */}
      <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[var(--card)] to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[var(--card)] to-transparent z-10" />

      <motion.div
        className="flex whitespace-nowrap items-center"
        animate={{ x: xAnim }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 35,
        }}
      >
        <div className="flex gap-12 px-6 items-center">
          {/* Double the items for seamless looping */}
          {[...items, ...items, ...items, ...items].map((item, i) => (
            <div key={i} className="flex items-center gap-12">
              <span 
                className="text-sm uppercase tracking-widest"
                style={{ 
                  fontFamily: 'var(--font-interface)', 
                  fontWeight: 'var(--font-weight-medium)',
                  color: 'var(--neutral-40)'
                }}
              >
                {item}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--blurple-main)] opacity-40" />
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
