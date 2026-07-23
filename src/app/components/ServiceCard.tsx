interface ServiceCardProps {
  title: string;
  description: string;
}

export function ServiceCard({ title, description }: ServiceCardProps) {
  return (
    <div
      className="rounded-lg p-6 hover:shadow-lg transition-all duration-300 group border"
      style={{
        backgroundColor: 'var(--card)',
        borderColor: 'var(--neutral-20)',
      }}
      onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--neutral-30)'}
      onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--neutral-20)'}
    >
      <h3
        className="text-xl mb-4 group-hover:text-primary transition-colors"
        style={{
          fontFamily: 'var(--font-interface)',
          fontWeight: 'var(--font-weight-bold)',
          letterSpacing: '-0.01em',
          color: 'var(--neutral-black)',
        }}
      >
        {title}
      </h3>
      <p
        className="leading-relaxed text-sm"
        style={{
          fontFamily: 'var(--font-interface)',
          fontWeight: 'var(--font-weight-normal)',
          color: 'var(--neutral-40)',
        }}
      >
        {description}
      </p>
    </div>
  );
}
