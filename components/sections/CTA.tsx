import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { ContainerStack } from '@/components/svg/TransportIcons';

export function CTA() {
  return (
    <section className="py-32 px-6 md:px-12 bg-bg-secondary border-t border-b border-border text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,var(--color-accent-dim)_0%,transparent_70%)]" />

      {/* Decorative container stack */}
      <div className="absolute right-10 bottom-10 w-40 opacity-[0.04] text-text-primary hidden lg:block">
        <ContainerStack />
      </div>

      <div className="max-w-[1200px] mx-auto relative z-10">
        <SectionHeader
          label="Get Started"
          title={<>Request a Supply Chain<br />Optimization Consultation</>}
          subtitle="If your organization has untapped efficiency opportunities within procurement or logistics operations, our team can perform a preliminary operational review."
        />
        <Reveal>
          <div className="flex justify-center gap-4 flex-wrap mt-8">
            <Button href="/contact" variant="primary">Schedule Strategy Call</Button>
            <Button href="/contact" variant="secondary">Request Operational Assessment</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
