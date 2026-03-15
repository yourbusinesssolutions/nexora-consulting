import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';
import { ValueChart } from '@/components/canvas/ValueChart';
import { VALUE_POINTS } from '@/lib/constants';

export function ValueProposition() {
  return (
    <section className="py-28 px-6 md:px-12 bg-bg-secondary border-t border-b border-border" id="value">
      <div className="max-w-[1200px] mx-auto">
        <SectionHeader label="Why Nexora" title={<>Transform Your Supply Chain with<br />Data-Driven Intelligence</>} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-12 items-center">
          <Reveal>
            <div>
              <p className="text-text-secondary text-[1.05rem] leading-relaxed mb-6">
                Most companies operate supply chains with hidden inefficiencies: suboptimal procurement pricing, fragmented supplier networks, inefficient logistics routes, and limited data visibility.
              </p>
              <p className="text-text-secondary text-[1.05rem] leading-relaxed mb-8">
                Our consultancy combines AI analytics, operational expertise, and industry experience to identify and unlock measurable improvements in cost efficiency, procurement strategy, and logistics performance.
              </p>
              <ul className="flex flex-col gap-3 list-none">
                {VALUE_POINTS.map((point) => (
                  <li key={point} className="flex items-center gap-3 text-text-secondary text-[0.95rem]">
                    <span className="w-2 h-2 border-[1.5px] border-accent rotate-45 shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={2}>
            <div className="h-[350px] lg:h-[400px] border border-border bg-bg-card overflow-hidden shadow-sm">
              <ValueChart />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
