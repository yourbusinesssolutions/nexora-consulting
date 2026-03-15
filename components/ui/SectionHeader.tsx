import { Reveal } from './Reveal';

interface SectionHeaderProps {
  label: string;
  title: React.ReactNode;
  subtitle?: string;
}

export function SectionHeader({ label, title, subtitle }: SectionHeaderProps) {
  return (
    <>
      <Reveal>
        <span className="section-label relative inline-block text-[0.7rem] font-semibold tracking-[0.2em] uppercase text-accent pl-8">
          {label}
        </span>
      </Reveal>
      <Reveal>
        <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] font-normal tracking-tight leading-[1.15] mb-6 text-text-primary">
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal>
          <p className="text-[1.05rem] text-text-secondary max-w-[600px] leading-relaxed">
            {subtitle}
          </p>
        </Reveal>
      )}
    </>
  );
}
