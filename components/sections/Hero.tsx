'use client';

import { useEffect, useState } from 'react';
import { HeroNetwork } from '@/components/canvas/HeroNetwork';
import { Button } from '@/components/ui/Button';
import { CargoShip } from '@/components/svg/TransportIcons';

export function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handle = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handle, { passive: true });
    return () => window.removeEventListener('scroll', handle);
  }, []);

  return (
    <section className="min-h-screen flex items-center relative py-32 px-6 md:px-12 overflow-hidden" id="hero">
      {/* Background photo with parallax */}
      <div
        className="absolute inset-0 z-0"
        style={{ transform: `translateY(${scrollY * 0.25}px)` }}
      >
        <img
          src="https://images.unsplash.com/photo-1494412574643-ff11b0a5eb19?w=1920&q=80"
          alt=""
          className="w-full h-[120%] object-cover opacity-15"
        />
      </div>

      {/* Canvas network */}
      <div className="absolute inset-0 z-[1]">
        <HeroNetwork />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 z-[2] bg-[radial-gradient(ellipse_80%_60%_at_20%_50%,rgba(20,184,166,0.06)_0%,transparent_70%),radial-gradient(ellipse_60%_80%_at_80%_30%,rgba(59,130,246,0.04)_0%,transparent_70%),linear-gradient(180deg,transparent_0%,var(--color-bg-primary)_100%)]" />

      {/* Decorative ship SVG */}
      <div className="absolute bottom-20 right-0 z-[1] w-[400px] opacity-[0.04] text-text-primary hidden lg:block">
        <CargoShip />
      </div>

      {/* Content */}
      <div className="relative z-[3] max-w-[800px]">
        <div className="animate-fade-up [animation-delay:0.2s] inline-flex items-center gap-2 px-4 py-1.5 border border-border rounded-full text-xs font-medium text-accent tracking-widest uppercase mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-dot" />
          Supply Chain Intelligence
        </div>

        <h1 className="animate-fade-up [animation-delay:0.4s] font-serif text-[clamp(2.8rem,6vw,5rem)] leading-[1.08] font-normal tracking-tight mb-6 text-text-primary">
          AI-Powered Supply Chain &amp; <em className="italic text-accent">Procurement</em> Optimization
        </h1>

        <p className="animate-fade-up [animation-delay:0.6s] text-lg text-text-secondary max-w-[600px] leading-relaxed mb-10">
          Helping global companies reduce supply chain costs, improve procurement decisions, and optimize logistics operations using advanced data analytics and artificial intelligence.
        </p>

        <div className="animate-fade-up [animation-delay:0.8s] flex flex-wrap gap-4">
          <Button href="/contact" variant="primary">Schedule a Strategy Call</Button>
          <Button href="/contact" variant="secondary">Request an Assessment</Button>
        </div>
      </div>
    </section>
  );
}
