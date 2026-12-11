import { useState } from 'react';
import { Award, Wrench, Trophy, Users, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const typeConfig = {
  Certification: { icon: Award, badge: 'text-sky-300 border-sky-400/30 bg-sky-500/10' },
  Workshop: { icon: Wrench, badge: 'text-cyan-300 border-cyan-400/30 bg-cyan-500/10' },
  Achievement: { icon: Trophy, badge: 'text-amber-300 border-amber-400/30 bg-amber-500/10' },
  Activity: { icon: Users, badge: 'text-indigo-300 border-indigo-400/30 bg-indigo-500/10' },
};

/**
 * Achievements & Certifications section with category filter tabs.
 */
export default function Achievements() {
  const { achievements } = portfolioData;
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Certification', 'Workshop', 'Achievement', 'Activity'];
  const filteredItems =
    filter === 'All'
      ? achievements
      : achievements.filter((item) => item.type === filter);

  return (
    <section id="achievements" className="scroll-mt-20 py-20 sm:py-24 border-t border-slate-800/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <SectionHeading
              index="05."
              title="Achievements & Certifications"
              subtitle="Certifications, technical workshops, hackathon recognitions, and campus activities."
            />

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2 md:mb-12" role="tablist" aria-label="Filter achievements">
              {categories.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(cat)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-mono transition-colors ${
                      active
                        ? 'bg-sky-500/20 text-sky-300 border border-sky-400/40'
                        : 'bg-slate-900/60 text-slate-400 border border-slate-800 hover:text-white hover:border-slate-700'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredItems.map((item, idx) => {
            const config = typeConfig[item.type] || typeConfig.Certification;
            const Icon = config.icon;
            return (
              <Reveal key={item.id} delay={idx * 70}>
                <div className="surface-card h-full rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-mono ${config.badge}`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span>{item.type}</span>
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        {item.date}
                      </span>
                    </div>

                    <h3 className="mt-4 text-base sm:text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm font-medium text-sky-400/90">
                      {item.issuer}
                    </p>
                    <p className="mt-3 text-sm text-slate-300/90 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {item.credentialUrl && (
                    <div className="mt-5 pt-4 border-t border-slate-800/80">
                      <a
                        href={item.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-400 hover:text-sky-300 transition-colors"
                      >
                        <span>View Credential</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
