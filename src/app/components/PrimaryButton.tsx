import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';

interface PrimaryButtonProps {
  children: React.ReactNode;
  to?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  className?: string;
}

export function PrimaryButton({ children, to, onClick, type = 'button', className = '' }: PrimaryButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPos({ x: x * 0.25, y: y * 0.25 });
  };

  const handleMouseLeave = () => setPos({ x: 0, y: 0 });

  const baseStyles = 'inline-flex items-center justify-center px-8 py-3.5 rounded-full text-base relative overflow-hidden group';
  const brandStyles: React.CSSProperties = {
    backgroundColor: 'var(--blurple-main)',
    color: 'var(--primary-foreground)',
    fontFamily: 'var(--font-interface)',
    fontWeight: 'var(--font-weight-medium)',
    boxShadow: '0 1px 2px rgba(89, 101, 242, 0.1)',
  };

  const innerContent = (
    <>
      <span
        className="absolute inset-0 origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-300 ease-out"
        style={{ backgroundColor: 'var(--blurple-50)' }}
      />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  );

  if (to) {
    return (
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ x: pos.x, y: pos.y }}
        transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
        className="inline-block"
      >
        <Link to={to} className={`${baseStyles} ${className}`} onClick={onClick} style={brandStyles}>
          {innerContent}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className="inline-block"
    >
      <button type={type} onClick={onClick} className={`${baseStyles} ${className}`} style={brandStyles}>
        {innerContent}
      </button>
    </motion.div>
  );
}
