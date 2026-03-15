import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';
import { GLOBAL_CAPABILITIES } from '@/lib/constants';

const ICONS: Record<string, React.ReactNode> = {
  cube: (
    <svg className="w-9 h-9 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  ),
  people: (
    <svg className="w-9 h-9 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  star: (
    <svg className="w-9 h-9 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  pin: (
    <svg className="w-9 h-9 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
};

export function Global() {
  return (
    <section className="py-28 px-6 md:px-12" id="global">
      <div className="max-w-[1200px] mx-auto">
        <SectionHeader
          label="Global Reach"
          title={<>International Consulting<br />Capabilities</>}
          subtitle="Our consultancy supports organizations globally. Our consultant network is available for international projects."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mt-12">
          {GLOBAL_CAPABILITIES.map((cap, i) => (
            <Reveal key={cap.title} delay={i} variant="scale">
              <div className="p-6 border border-border bg-bg-card text-center transition-all duration-300 hover:border-border-hover hover:-translate-y-1">
                <div className="flex justify-center mb-4">{ICONS[cap.icon]}</div>
                <h4 className="text-[0.95rem] font-medium mb-2 text-text-primary">{cap.title}</h4>
                <p className="text-[0.8rem] text-text-muted">{cap.subtitle}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
