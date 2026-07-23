interface TagProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary';
}

export function Tag({ children, variant = 'default' }: TagProps) {
  const baseStyles = 'inline-flex items-center px-3 py-1.5 text-xs tracking-wide rounded-full border';

  const variantStyles = variant === 'primary'
    ? {
        backgroundColor: 'var(--blurple-white)',
        color: 'var(--blurple-main)',
        borderColor: 'var(--blurple-20)',
        fontFamily: 'var(--font-interface)',
        fontWeight: 'var(--font-weight-medium)',
      }
    : {
        backgroundColor: 'var(--card)',
        color: 'var(--neutral-40)',
        borderColor: 'var(--neutral-20)',
        fontFamily: 'var(--font-interface)',
        fontWeight: 'var(--font-weight-medium)',
      };

  return <span className={baseStyles} style={variantStyles}>{children}</span>;
}
