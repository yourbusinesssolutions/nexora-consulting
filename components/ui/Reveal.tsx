'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  variant?: 'fade-up' | 'slide-left' | 'slide-right' | 'scale';
}

export function Reveal({ children, delay = 0, className = '', variant = 'fade-up' }: RevealProps) {
  const ref = useScrollReveal();
  const delayClass = delay > 0 ? `reveal-delay-${delay}` : '';
  const baseClass = {
    'fade-up': 'reveal-base',
    'slide-left': 'reveal-slide-left',
    'slide-right': 'reveal-slide-right',
    'scale': 'reveal-scale',
  }[variant];

  return (
    <div ref={ref} className={`${baseClass} ${delayClass} ${className}`}>
      {children}
    </div>
  );
}
