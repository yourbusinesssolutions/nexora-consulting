import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';
import { METHODOLOGY_STEPS } from '@/lib/constants';

export function Methodology() {
  return (
    <section className="py-28 px-6 md:px-12 bg-bg-secondary border-t border-b border-border" id="methodology">
      <div className="max-w-[1200px] mx-auto">
        <SectionHeader label="How We Work" title="Our Methodology" />

        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-8 mt-12 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden xl:block absolute top-[28px] left-[5%] right-[5%] h-px bg-gradient-to-r from-accent/30 to-accent/5" />

          {METHODOLOGY_STEPS.map((step, i) => (
            <Reveal key={step.number} delay={i as 0 | 1 | 2 | 3 | 4}>
              <div className="text-center relative">
                <div className="w-4 h-4 border-2 border-accent bg-bg-secondary mx-auto mb-6 relative z-10 transition-all duration-300 hover:bg-accent hover:shadow-[0_0_20px_var(--color-accent-glow)]" />
                <div className="font-serif text-[0.9rem] text-accent mb-2">{step.number}</div>
                <h4 className="text-[0.9rem] font-medium mb-2 text-text-primary">{step.title}</h4>
                <p className="text-[0.8rem] text-text-muted">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="text-center mt-12 text-text-secondary text-[0.95rem]">
            Projects can be executed fully remote or on-site depending on operational complexity.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
