import { useLang } from './LangProvider';

export function LangToggle({ size = 36 }: { size?: number }) {
  const { lang, toggleLang } = useLang();

  return (
    <button
      onClick={toggleLang}
      aria-label="Toggle language"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '50%',
        border: '1.5px solid var(--border)',
        background: 'transparent',
        cursor: 'pointer',
        fontFamily: lang === 'he'
          ? "'Satoshi Variable', sans-serif"
          : "'Tel Aviv Modernist', sans-serif",
        fontSize: lang === 'en' ? `${Math.round(size * 0.47)}px` : `${Math.round(size * 0.38)}px`,
        fontWeight: 600,
        color: 'var(--muted-foreground)',
        letterSpacing: '0.01em',
        transition: 'background 0.18s ease, border-color 0.18s ease, color 0.18s ease',
        flexShrink: 0,
        lineHeight: 1,
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.background = 'var(--foreground)';
        el.style.borderColor = 'var(--foreground)';
        el.style.color = 'var(--background)';
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.background = 'transparent';
        el.style.borderColor = 'var(--border)';
        el.style.color = 'var(--muted-foreground)';
      }}
    >
      {lang === 'en' ? 'ע' : 'EN'}
    </button>
  );
}
