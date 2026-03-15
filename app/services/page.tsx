import type { Metadata } from 'next';
import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { SERVICES_DETAILED } from '@/lib/constants';
import { SupplyChainFlow } from '@/components/svg/TransportIcons';

export const metadata: Metadata = {
  title: 'Services — Nexora Consulting',
  description: 'AI-driven supply chain optimization, procurement intelligence, logistics analytics, and automation implementation services.',
};

export default function ServicesPage() {
  return (
    <main>
      {/* Page Hero */}
      <section className="relative pt-40 pb-24 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920&q=80"
            alt=""
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-bg-primary/50 to-bg-primary z-[1]" />
        <div className="max-w-300 mx-auto relative z-[2]">
          <Reveal>
            <span className="section-label relative inline-block text-[0.7rem] font-semibold tracking-[0.2em] uppercase text-accent pl-8 mb-4">
              Our Services
            </span>
          </Reveal>
          <Reveal>
            <h1 className="font-serif text-[clamp(2.4rem,5vw,4rem)] leading-[1.1] font-normal tracking-tight mb-6 text-text-primary">
              Comprehensive Supply Chain<br />& Procurement Solutions
            </h1>
          </Reveal>
          <Reveal>
            <p className="text-lg text-text-secondary max-w-[600px] leading-relaxed">
              From operational assessment to AI implementation, we deliver measurable improvements across your entire supply chain ecosystem.
            </p>
          </Reveal>

          {/* Decorative supply chain flow */}
          <Reveal>
            <div className="mt-12 text-accent">
              <SupplyChainFlow className="w-full max-w-175 h-auto" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-300 mx-auto">
          {SERVICES_DETAILED.map((service, i) => (
            <div key={service.number} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i > 0 ? 'mt-24' : ''}`}>
              <Reveal variant={i % 2 === 0 ? 'slide-left' : 'slide-right'} className={i % 2 !== 0 ? 'lg:order-2' : ''}>
                <div>
                  <div className="font-serif text-6xl text-text-muted/20 leading-none mb-4">{service.number}</div>
                  <h2 className="font-serif text-3xl font-normal mb-4 text-text-primary">{service.title}</h2>
                  <p className="text-text-secondary text-[1.05rem] leading-relaxed mb-6">{service.longDescription}</p>
                  <ul className="space-y-3">
                    {service.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-3 text-text-secondary text-[0.95rem]">
                        <span className="w-2 h-2 border-[1.5px] border-accent rotate-45 shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 mt-6">
                    {service.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 bg-accent-dim text-accent text-xs font-medium tracking-wide">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
              <Reveal variant={i % 2 === 0 ? 'slide-right' : 'slide-left'} delay={1} className={i % 2 !== 0 ? 'lg:order-1' : ''}>
                <div className="overflow-hidden border border-border">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-72 lg:h-96 object-cover opacity-60 hover:opacity-80 transition-opacity duration-500"
                  />
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24 px-6 md:px-12 bg-bg-secondary border-t border-border text-center">
        <div className="max-w-300 mx-auto">
          <Reveal>
            <h2 className="font-serif text-3xl font-normal mb-4 text-text-primary">
              Ready to optimize your operations?
            </h2>
          </Reveal>
          <Reveal>
            <p className="text-text-secondary text-lg mb-8 max-w-[500px] mx-auto">
              Schedule a strategy call to discuss how our services can deliver measurable improvements for your organization.
            </p>
          </Reveal>
          <Reveal>
            <Button href="/contact" variant="primary">Schedule a Strategy Call</Button>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
