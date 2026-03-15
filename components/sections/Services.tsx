import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';
import { SERVICES } from '@/lib/constants';
import { SupplyChainFlow } from '@/components/svg/TransportIcons';

export function Services() {
  return (
    <section className="py-28 px-6 md:px-12 bg-bg-secondary border-t border-b border-border" id="services">
      <div className="max-w-[1200px] mx-auto">
        <SectionHeader
          label="What We Do"
          title="Our Services"
          subtitle="End-to-end consulting from operational assessment to AI implementation."
        />

        {/* Decorative supply chain flow */}
        <Reveal>
          <div className="mt-8 mb-4 text-accent overflow-hidden">
            <SupplyChainFlow className="w-full max-w-[700px] h-auto" />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {SERVICES.map((service, i) => (
            <Reveal key={service.number} delay={i} variant="scale">
              <div className="p-8 bg-bg-card border border-border transition-all duration-400 hover:border-border-hover hover:bg-bg-card-hover">
                <div className="font-serif text-5xl text-text-muted/30 leading-none mb-6">{service.number}</div>
                <h3 className="font-serif text-2xl font-normal mb-4 text-text-primary">{service.title}</h3>
                <p className="text-text-secondary text-[0.95rem] leading-relaxed mb-6">{service.description}</p>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-accent-dim text-accent text-xs font-medium tracking-wide">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
