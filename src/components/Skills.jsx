import { Code2, Globe, Database, Wrench } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const iconMap = {
  Code2,
  Globe,
  Database,
  Wrench,
};

/**
 * Technical Skills section organized into clean, categorized cards.
 */
export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="scroll-mt-20 py-20 sm:py-24 border-t border-slate-800/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            index="03."
            title="Technical Skills"
            subtitle="Core languages, web technologies, databases, and engineering toolchains I work with."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {skills.map((group, idx) => {
            const Icon = iconMap[group.iconName] || Code2;
            return (
              <Reveal key={group.category} delay={idx * 75}>
                <div className="surface-card h-full rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3.5">
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">
                          {group.category}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-400">
                          {group.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center rounded-lg border border-slate-700/80 bg-[#081226] px-3.5 py-2 text-sm font-medium text-slate-200 transition-all duration-200 hover:border-sky-400/50 hover:bg-sky-500/10 hover:text-sky-200"
                        >
                          <span className="mr-2 h-1.5 w-1.5 rounded-full bg-sky-400/80" />
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
