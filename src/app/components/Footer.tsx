import { Link } from 'react-router';
import { useTheme } from './ThemeProvider';
import { useLang } from './LangProvider';
import staWordmark from '../../assets/brand/sta-wordmark.png';

export function Footer() {
  const { theme } = useTheme();
  const { isHe } = useLang();
  const isDark = theme === 'dark';

  const navLinks = isHe
    ? [
        { to: '/work',     label: 'פורטפוליו' },
        { to: '/about',    label: 'אודות' },
        { to: '/services', label: 'שירותים' },
        { to: '/contact',  label: 'צור קשר' },
      ]
    : [
        { to: '/work',     label: 'Work' },
        { to: '/about',    label: 'About' },
        { to: '/services', label: 'Services' },
        { to: '/contact',  label: 'Contact' },
      ];

  return (
    <footer className="border-t" style={{ backgroundColor: 'var(--neutral-white)', borderColor: 'var(--neutral-20)' }}>
      <div className="w-full px-4 md:px-6 py-16 lg:py-20">
        <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-6 lg:gap-3">

          {/* Studio Info */}
          <div className="col-span-4 md:col-span-4 lg:col-span-5 lg:col-start-2">
            <Link
              to="/"
              className="inline-block mb-6 transition-opacity hover:opacity-70"
              aria-label="Studio Tom Arbeli - Home"
            >
              {isHe ? (
                // Hebrew wordmark - text until PNG asset is provided
                // TODO: Replace with <img src={staWordmarkHe} ...> when Tom provides the file
                <span
                  style={{
                    fontFamily: 'var(--font-interface)',
                    fontWeight: '800',
                    fontSize: '18px',
                    letterSpacing: '0.05em',
                    color: isDark ? 'rgba(255,255,255,0.9)' : 'var(--neutral-black)',
                    display: 'block',
                  }}
                >
                  סטודיו טום ארבלי
                </span>
              ) : (
                <img
                  src={staWordmark}
                  alt="Studio Tom Arbeli"
                  className="h-5 lg:h-6 w-auto select-none"
                  style={{ filter: isDark ? 'brightness(0) invert(1)' : 'none' }}
                  draggable={false}
                />
              )}
            </Link>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--neutral-40)' }}>
              {isHe
                ? <>סטודיו עיצוב עצמאי לזהות מותג,<br />עיצוב UX/UI ומערכות ויזואליות.</>
                : <>Independent design studio for brand identity,<br />UX/UI design and visual systems.</>
              }
            </p>
          </div>

          {/* Navigation */}
          <div className="col-span-2 md:col-span-2 lg:col-span-2 lg:col-start-9">
            <p className="text-xs uppercase tracking-wider mb-6" style={{ color: 'var(--neutral-30)' }}>
              {isHe ? 'ניווט' : 'Navigation'}
            </p>
            <nav className="flex flex-col gap-3">
              {navLinks.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  className="text-sm transition-colors"
                  style={{ color: 'var(--neutral-40)' }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--neutral-black)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--neutral-40)'}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Connect */}
          <div className="col-span-2 md:col-span-2 lg:col-span-3 lg:col-start-13">
            <p className="text-xs uppercase tracking-wider mb-6" style={{ color: 'var(--neutral-30)' }}>
              {isHe ? 'צור קשר' : 'Connect'}
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:studio.tomarbeli@gmail.com"
                className="text-sm transition-colors"
                style={{ color: 'var(--neutral-40)' }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--neutral-black)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--neutral-40)'}
              >
                studio.tomarbeli@gmail.com
              </a>
              <a
                href="https://instagram.com/studio.tomarbeli"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm transition-colors"
                style={{ color: 'var(--neutral-40)' }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--neutral-black)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--neutral-40)'}
              >
                Instagram
              </a>
              <a
                href="https://linkedin.com/in/tomarbeli"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm transition-colors"
                style={{ color: 'var(--neutral-40)' }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--neutral-black)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--neutral-40)'}
              >
                LinkedIn
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t grid grid-cols-4 md:grid-cols-8 lg:grid-cols-16 gap-3" style={{ borderColor: 'var(--neutral-20)' }}>
          <div className="col-span-4 md:col-span-8 lg:col-span-14 lg:col-start-2 flex flex-col md:flex-row justify-between gap-4">
            <p className="text-xs" style={{ color: 'var(--neutral-30)' }}>
              {isHe
                ? `© ${new Date().getFullYear()} סטודיו טום ארבלי. כל הזכויות שמורות.`
                : `© ${new Date().getFullYear()} Studio Tom Arbeli. All rights reserved.`
              }
            </p>
            <p className="text-xs" style={{ color: 'var(--neutral-30)' }}>
              {isHe ? 'מישראל' : 'Based in Israel'}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
