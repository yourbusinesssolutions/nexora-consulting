import type { Metadata } from 'next';
import { Contact } from '@/components/sections/Contact';
import { Reveal } from '@/components/ui/Reveal';
import { RouteNetwork } from '@/components/svg/TransportIcons';

export const metadata: Metadata = {
  title: 'Contact — Nexora Consulting',
  description: 'Schedule a strategy call or request an operational assessment for your supply chain and procurement operations.',
};

export default function ContactPage() {
  return (
    <main>
      {/* Page Hero */}
      <section className="relative pt-40 pb-8 px-6 md:px-12 overflow-hidden">
        {/* Decorative route network */}
        <div className="absolute right-0 top-20 w-96 text-accent opacity-[0.05] hidden lg:block">
          <RouteNetwork />
        </div>

        <div className="max-w-300 mx-auto relative z-[2]">
          <Reveal>
            <span className="section-label relative inline-block text-[0.7rem] font-semibold tracking-[0.2em] uppercase text-accent pl-8 mb-4">
              Contact Us
            </span>
          </Reveal>
          <Reveal>
            <h1 className="font-serif text-[clamp(2.4rem,5vw,4rem)] leading-[1.1] font-normal tracking-tight mb-6 text-text-primary">
              Request a Supply Chain<br />Optimization Consultation
            </h1>
          </Reveal>
          <Reveal>
            <p className="text-lg text-text-secondary max-w-[600px] leading-relaxed">
              If your organization has untapped efficiency opportunities within procurement or logistics operations, our team can perform a preliminary operational review.
            </p>
          </Reveal>
        </div>
      </section>

      <Contact />
    </main>
  );
}
