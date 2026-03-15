import type { Metadata } from 'next';
import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { Experience } from '@/components/sections/Experience';
import { Methodology } from '@/components/sections/Methodology';
import { Global } from '@/components/sections/Global';
import { RouteNetwork } from '@/components/svg/TransportIcons';

export const metadata: Metadata = {
  title: 'About — Nexora Consulting',
  description: 'Our philosophy, methodology, and international consulting approach for AI-driven supply chain and procurement optimization.',
};

export default function AboutPage() {
  return (
    <main>
      {/* Page Hero */}
      <section className="relative pt-40 pb-24 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1920&q=80"
            alt=""
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-bg-primary/50 to-bg-primary z-[1]" />

        {/* Decorative route network */}
        <div className="absolute right-0 top-24 w-80 text-accent opacity-[0.06] hidden lg:block z-[1]">
          <RouteNetwork />
        </div>

        <div className="max-w-300 mx-auto relative z-[2]">
          <Reveal>
            <span className="section-label relative inline-block text-[0.7rem] font-semibold tracking-[0.2em] uppercase text-accent pl-8 mb-4">
              About Nexora
            </span>
          </Reveal>
          <Reveal>
            <h1 className="font-serif text-[clamp(2.4rem,5vw,4rem)] leading-[1.1] font-normal tracking-tight mb-6 text-text-primary">
              Data-Driven Consulting<br />for Global Supply Chains
            </h1>
          </Reveal>
          <Reveal>
            <p className="text-lg text-text-secondary max-w-[600px] leading-relaxed">
              We combine deep operational experience with modern AI analytics to help organizations unlock measurable improvements in cost efficiency, procurement strategy, and logistics performance.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 px-6 md:px-12 bg-bg-secondary border-t border-b border-border">
        <div className="max-w-300 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <Reveal variant="slide-left">
              <div>
                <span className="section-label relative inline-block text-[0.7rem] font-semibold tracking-[0.2em] uppercase text-accent pl-8 mb-4">
                  Our Philosophy
                </span>
                <h2 className="font-serif text-3xl font-normal mb-6 text-text-primary">
                  Measurable Impact Over Theory
                </h2>
                <p className="text-text-secondary text-[1.05rem] leading-relaxed mb-4">
                  We believe in the power of data to transform supply chain operations. Every engagement begins with a rigorous assessment of operational data, followed by AI-driven analysis that identifies concrete, actionable opportunities.
                </p>
                <p className="text-text-secondary text-[1.05rem] leading-relaxed">
                  Our approach is not theoretical — it is grounded in real-world operational experience from organizations that process millions of transactions daily. We focus on results that can be measured in cost reduction, efficiency gains, and improved decision-making.
                </p>
              </div>
            </Reveal>
            <Reveal variant="slide-right" delay={1}>
              <div className="overflow-hidden border border-border">
                <img
                  src="https://images.unsplash.com/photo-1494412574643-ff11b0a5eb19?w=800&q=80"
                  alt="Container port logistics operations"
                  className="w-full h-80 object-cover opacity-60"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Reuse existing sections */}
      <Experience />
      <Methodology />
      <Global />

      {/* Bottom CTA */}
      <section className="py-24 px-6 md:px-12 bg-bg-secondary border-t border-border text-center">
        <div className="max-w-300 mx-auto">
          <Reveal>
            <h2 className="font-serif text-3xl font-normal mb-4 text-text-primary">
              Work with our consulting team
            </h2>
          </Reveal>
          <Reveal>
            <p className="text-text-secondary text-lg mb-8 max-w-[500px] mx-auto">
              Ready to explore how data-driven intelligence can transform your supply chain? Let&apos;s start the conversation.
            </p>
          </Reveal>
          <Reveal>
            <Button href="/contact" variant="primary">Get in Touch</Button>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
