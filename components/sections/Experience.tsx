import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';
import { DOMAINS } from '@/lib/constants';

const ICONS: Record<string, React.ReactNode> = {
  briefcase: (
    <svg className="w-8 h-8 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    </svg>
  ),
  globe: (
    <svg className="w-8 h-8 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  document: (
    <svg className="w-8 h-8 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  ),
  truck: (
    <svg className="w-8 h-8 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="1" y="3" width="15" height="13" />
      <polygon points="23 7 16 12 16 3 23 7" />
      <line x1="1" y1="20" x2="23" y2="20" />
    </svg>
  ),
};

export function Experience() {
  return (
    <section className="py-28 px-6 md:px-12" id="experience">
      <div className="max-w-[1200px] mx-auto">
        <SectionHeader label="Industry Expertise" title={<>Built on Real-World<br />Operational Knowledge</>} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-12">
          <Reveal variant="slide-left">
            <div>
              <p className="text-text-secondary text-[1.05rem] leading-relaxed mb-6">
                Our consulting network includes experienced professionals who have worked with major logistics and e-commerce organizations.
              </p>
              <p className="text-text-secondary text-[1.05rem] leading-relaxed mb-8">
                Our experts combine practical industry knowledge with modern AI analytics frameworks to deliver solutions that work in real operational environments.
              </p>
              <div className="overflow-hidden border border-border">
                <img
                  src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80"
                  alt="Transport fleet operations"
                  className="w-full h-48 object-cover opacity-70"
                />
              </div>
            </div>
          </Reveal>

          <Reveal variant="slide-right" delay={1}>
            <div className="grid grid-cols-2 gap-4">
              {DOMAINS.map((domain) => (
                <div key={domain.title} className="p-5 border border-border bg-bg-card transition-all duration-300 hover:border-border-hover">
                  {ICONS[domain.icon]}
                  <h4 className="text-[0.9rem] font-medium mt-3 mb-1 text-text-primary">{domain.title}</h4>
                  <p className="text-[0.8rem] text-text-muted">{domain.subtitle}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
