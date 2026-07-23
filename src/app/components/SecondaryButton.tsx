import { Link } from 'react-router';

interface SecondaryButtonProps {
  children: React.ReactNode;
  to?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  className?: string;
}

export function SecondaryButton({ children, to, onClick, type = 'button', className = '' }: SecondaryButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center px-8 py-3.5 rounded-full text-base border transition-all duration-200';
  const brandStyles = {
    backgroundColor: 'var(--card)',
    color: 'var(--neutral-black)',
    borderColor: 'var(--neutral-20)',
    fontFamily: 'var(--font-interface)',
    fontWeight: 'var(--font-weight-medium)',
  };

  if (to) {
    return (
      <Link
        to={to}
        className={`${baseStyles} ${className}`}
        onClick={onClick}
        style={brandStyles}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = 'var(--neutral-black)';
          e.currentTarget.style.color = 'var(--neutral-white)';
          e.currentTarget.style.borderColor = 'var(--neutral-black)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'var(--card)';
          e.currentTarget.style.color = 'var(--neutral-black)';
          e.currentTarget.style.borderColor = 'var(--neutral-20)';
        }}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${className}`}
      style={brandStyles}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = 'var(--neutral-black)';
        e.currentTarget.style.color = 'var(--neutral-white)';
        e.currentTarget.style.borderColor = 'var(--neutral-black)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = 'var(--card)';
        e.currentTarget.style.color = 'var(--neutral-black)';
        e.currentTarget.style.borderColor = 'var(--neutral-20)';
      }}
    >
      {children}
    </button>
  );
}
