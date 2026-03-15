'use client';

import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';
import { useCountUp } from '@/hooks/useCountUp';
import { METRICS } from '@/lib/constants';

function MetricCard({ metric, delay }: { metric: typeof METRICS[number]; delay: number }) {
  const { count, ref } = useCountUp(metric.numericValue, 2000);

  return (
    <Reveal delay={delay} variant="scale">
      <div ref={ref} className="p-8 bg-bg-card border border-border transition-all duration-400 hover:border-border-hover hover:-translate-y-1 relative overflow-hidden group">
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
        <div className="font-serif text-[2.8rem] text-accent leading-none mb-3">
          {metric.prefix}{count}{metric.suffix}
        </div>
        <div className="text-[0.85rem] text-text-secondary leading-relaxed">{metric.label}</div>
      </div>
    </Reveal>
  );
}

export function Impact() {
  return (
    <section className="py-28 px-6 md:px-12" id="impact">
      <div className="max-w-[1200px] mx-auto">
        <SectionHeader label="Operational Impact" title="Measurable Results We Deliver" />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-12">
          {METRICS.map((metric, i) => (
            <MetricCard key={metric.value} metric={metric} delay={i} />
          ))}
        </div>

        <Reveal>
          <div className="mt-10 py-5 px-6 border-l-2 border-accent bg-accent-dim text-text-secondary text-[0.95rem]">
            Our consultants combine AI analytics with real-world operational experience from leading logistics and e-commerce organizations.
          </div>
        </Reveal>
      </div>
    </section>
  );
}
