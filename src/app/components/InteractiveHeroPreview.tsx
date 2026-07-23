import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx } from 'clsx';

const projects = [
  { id: 'braind', name: 'BRAIND', tags: ['Identity', 'Strategy'], color: 'var(--neutral-20)' },
  { id: 'golong', name: 'GO.LONG', tags: ['UX/UI', 'System'], color: '#E8EAFF' },
  { id: 'lookin', name: 'LOOKIN', tags: ['App', 'Visuals'], color: '#F0F0F0' },
  { id: 'allygie', name: 'Allygie', tags: ['Brand', 'Web'], color: '#FFF4E8' },
];

export function InteractiveHeroPreview() {
  const [activeId, setActiveId] = useState(projects[0].id);

  return (
    <div className="relative w-full aspect-[4/3] bg-[var(--card)] rounded-xl border p-4 md:p-6 shadow-sm overflow-hidden flex flex-col group" style={{ borderColor: 'var(--neutral-20)' }}>
      {/* Decorative top bar */}
      <div className="flex justify-between items-center mb-6 pb-4 border-b" style={{ borderColor: 'var(--neutral-20)' }}>
        <div className="flex gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-neutral-200" />
          <div className="w-2.5 h-2.5 rounded-full bg-neutral-200" />
          <div className="w-2.5 h-2.5 rounded-full bg-neutral-200" />
        </div>
        <div className="text-[10px] uppercase tracking-widest" style={{ color: 'var(--neutral-40)', fontFamily: 'var(--font-interface)' }}>
          Select Preview
        </div>
      </div>

      <div className="flex flex-1 gap-6">
        {/* Left column: List of projects to hover over */}
        <div className="flex flex-col justify-center gap-3 w-1/3 z-10">
          {projects.map((p) => (
            <button
              key={p.id}
              className={clsx(
                "text-left p-3 rounded-lg transition-all duration-300 flex flex-col gap-1 border border-transparent",
                activeId === p.id ? "bg-[var(--card)] shadow-sm scale-105" : "hover:bg-[var(--muted)]"
              )}
              style={{
                borderColor: activeId === p.id ? 'var(--neutral-20)' : 'transparent',
              }}
              onMouseEnter={() => setActiveId(p.id)}
            >
              <span 
                className="text-sm font-medium transition-colors"
                style={{ 
                  color: activeId === p.id ? 'var(--blurple-main)' : 'var(--neutral-black)',
                  fontFamily: 'var(--font-interface)'
                }}
              >
                {p.name}
              </span>
              <div className="flex gap-1.5">
                {p.tags.map(t => (
                  <span key={t} className="text-[9px] uppercase tracking-wider text-neutral-400">
                    {t}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>

        {/* Right column: Active Preview Area */}
        <div className="flex-1 relative rounded-lg overflow-hidden bg-neutral-50 border" style={{ borderColor: 'var(--neutral-20)' }}>
          <AnimatePresence mode="wait">
            {projects.map((p) => (
              p.id === activeId && (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ backgroundColor: p.color }}
                >
                  <div className="relative">
                    {/* Abstract preview geometric shapes */}
                    <div className="w-32 h-32 rounded-lg bg-[var(--card)]/50 backdrop-blur-md shadow-lg border border-white/20 flex items-center justify-center transform -rotate-6 transition-transform group-hover:rotate-0 duration-500">
                      <span className="font-medium text-lg text-black/50" style={{ fontFamily: 'var(--font-display)' }}>
                        {p.name.slice(0, 1)}
                      </span>
                    </div>
                    <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-[var(--blurple-main)] opacity-10 blur-xl" />
                  </div>
                  
                  {/* Subtle caption */}
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-[10px] uppercase tracking-widest text-black/40 font-medium">
                    <span>Fig. {projects.indexOf(p) + 1}</span>
                    <span>Preview rendered</span>
                  </div>
                </motion.div>
              )
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
