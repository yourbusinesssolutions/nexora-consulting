import type { Metadata } from 'next';
import { Reveal } from '@/components/ui/Reveal';
import { INSIGHTS } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Insights — Nexora Consulting',
  description: 'Articles on supply chain optimization, procurement strategies, AI in logistics, and data-driven operations.',
};

export default function InsightsPage() {
  return (
    <main>
      {/* Page Hero */}
      <section className="pt-40 pb-16 px-6 md:px-12">
        <div className="max-w-300 mx-auto">
          <Reveal>
            <span className="section-label relative inline-block text-[0.7rem] font-semibold tracking-[0.2em] uppercase text-accent pl-8 mb-4">
              Insights
            </span>
          </Reveal>
          <Reveal>
            <h1 className="font-serif text-[clamp(2.4rem,5vw,4rem)] leading-[1.1] font-normal tracking-tight mb-6 text-text-primary">
              Supply Chain &amp;<br />Procurement Intelligence
            </h1>
          </Reveal>
          <Reveal>
            <p className="text-lg text-text-secondary max-w-[600px] leading-relaxed">
              Expert perspectives on cost reduction strategies, AI in logistics, procurement optimization, and emerging trends in supply chain management.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="pb-28 px-6 md:px-12">
        <div className="max-w-300 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INSIGHTS.map((article, i) => (
              <Reveal key={article.slug} delay={i % 3} variant="scale">
                <article className="bg-bg-card border border-border overflow-hidden transition-all duration-400 hover:border-border-hover hover:-translate-y-1 group">
                  <div className="overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-48 object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs font-medium text-accent tracking-wide uppercase">{article.category}</span>
                      <span className="text-text-muted text-xs">{new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                    <h3 className="font-serif text-xl font-normal mb-3 text-text-primary leading-snug group-hover:text-accent transition-colors duration-300">
                      {article.title}
                    </h3>
                    <p className="text-text-secondary text-[0.85rem] leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                    <div className="mt-4 text-accent text-sm font-medium flex items-center gap-1">
                      Read more <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
