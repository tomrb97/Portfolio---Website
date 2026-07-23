import { motion } from 'motion/react';
import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { useLang } from './LangProvider';

const methodsEn = [
  { num: '01', title: 'Define', desc: 'Understand the brand, audience, goals and creative direction.' },
  { num: '02', title: 'Design', desc: 'Build the visual language, UX direction and core system.' },
  { num: '03', title: 'Systemize', desc: 'Turn the design into repeatable assets, rules and components.' },
  { num: '04', title: 'Launch', desc: 'Prepare the brand or product for real-world use.' },
];

const methodsHe = [
  { num: '01', title: 'הגדרה', desc: 'הבנת המותג, קהל היעד, המטרות והכיוון היצירתי.' },
  { num: '02', title: 'עיצוב', desc: 'בניית שפה ויזואלית, כיוון UX ומערכת ליבה.' },
  { num: '03', title: 'מערכה', desc: 'הפיכת העיצוב לנכסים, כללים ורכיבים חוזרים.' },
  { num: '04', title: 'השקה', desc: 'הכנת המותג או המוצר לשימוש בעולם האמיתי.' },
];

export function MethodSection() {
  const { isHe } = useLang();
  const methods = isHe ? methodsHe : methodsEn;

  return (
    <section className="py-24 lg:py-32 bg-[var(--card)] border-t" style={{ borderColor: 'var(--neutral-20)' }}>
      <div className="w-full px-4 md:px-6">
        <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3 mb-16 lg:mb-24">
          <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="text-3xl lg:text-5xl mb-4"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', letterSpacing: '-0.01em', color: 'var(--neutral-black)' }}
              >
                {isHe ? 'שיטת הסטודיו' : 'Studio Method'}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-lg leading-relaxed"
                style={{ fontFamily: 'var(--font-interface)', fontWeight: 'var(--font-weight-normal)', color: 'var(--neutral-40)' }}
              >
                {isHe ? 'תהליך ברור ואסטרטגי לכל פרויקט.' : 'A clear, strategic process for every project.'}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.18 }}
            >
              <Link
                to="/services"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-medium border transition-all duration-300 hover:gap-4 group hover:bg-foreground hover:text-background hover:border-foreground"
                style={{
                  fontFamily: 'var(--font-interface)',
                  color: 'var(--neutral-black)',
                  borderColor: 'var(--neutral-20)',
                  backgroundColor: 'transparent',
                }}
              >
                {isHe ? 'כל השירותים' : 'View All Services'}
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" strokeWidth={2} style={{ transform: isHe ? 'scaleX(-1)' : 'none' }} />
              </Link>
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-6 lg:gap-8">
          <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2 grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {methods.map((method, i) => (
            <motion.div
              key={method.num}
              className="col-span-1"
              style={{}}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="border-t pt-8" style={{ borderColor: 'var(--neutral-20)' }}>
                <p className="text-xs tracking-widest mb-6" style={{ color: 'var(--neutral-30)', fontFamily: 'var(--font-interface)' }}>
                  {method.num}
                </p>
                <h3 className="text-xl lg:text-2xl mb-4" style={{ fontFamily: 'var(--font-display)', fontWeight: 'var(--font-weight-medium)', color: 'var(--neutral-black)' }}>
                  {method.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ fontFamily: 'var(--font-interface)', color: 'var(--neutral-40)' }}>
                  {method.desc}
                </p>
              </div>
            </motion.div>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
