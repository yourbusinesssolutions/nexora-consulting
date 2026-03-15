import Link from 'next/link';

interface ButtonProps {
  href: string;
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
  className?: string;
}

export function Button({ href, variant = 'primary', children, className = '' }: ButtonProps) {
  if (variant === 'primary') {
    return (
      <Link
        href={href}
        className={`btn-shine inline-flex items-center gap-2 px-8 py-4 bg-accent text-bg-primary font-sans text-[0.85rem] font-semibold uppercase tracking-wider no-underline transition-all duration-300 hover:shadow-[0_0_30px_var(--color-accent-glow)] hover:-translate-y-0.5 ${className}`}
      >
        {children}
        <span className="transition-transform duration-300">&rarr;</span>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 px-8 py-4 bg-transparent text-text-secondary font-sans text-[0.85rem] font-medium uppercase tracking-wider no-underline border border-border transition-all duration-300 hover:border-accent hover:text-accent hover:-translate-y-0.5 ${className}`}
    >
      {children}
      <span className="transition-transform duration-300">&rarr;</span>
    </Link>
  );
}
