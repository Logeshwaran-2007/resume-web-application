import { Cpu, Layers, Code } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const highlightIcons = [Layers, Cpu, Code];

/**
 * About Me section detailing academic background, technical interests, and career goals.
 */
export default function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-24 border-t border-slate-800/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            index="01."
            title="About Me"
            subtitle={about.headline}
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7 space-y-5 text-slate-300 leading-relaxed text-base">
            {about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </Reveal>

          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            {about.highlights.map((item, idx) => {
              const Icon = highlightIcons[idx % highlightIcons.length];
              return (
                <Reveal key={item.label} delay={idx * 80}>
                  <div className="surface-card rounded-xl p-5 flex items-start gap-4">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sky-400/25 bg-sky-500/10 text-sky-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                        {item.label}
                      </p>
                      <h3 className="mt-0.5 text-base font-semibold text-white">
                        {item.value}
                      </h3>
                      <p className="mt-1 text-sm text-slate-400">{item.detail}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
