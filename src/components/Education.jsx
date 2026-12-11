import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

/**
 * Education timeline section showcasing B.Tech CSBS at Thiagarajar College of Engineering.
 */
export default function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="scroll-mt-20 py-20 sm:py-24 border-t border-slate-800/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            index="02."
            title="Education"
            subtitle="Academic foundation blending computer science engineering with business systems strategy."
          />
        </Reveal>

        <div className="relative pl-6 sm:pl-8 border-l border-slate-800 space-y-8">
          {education.map((edu, idx) => (
            <Reveal key={edu.degree} delay={idx * 100}>
              <div className="relative">
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[31px] sm:-left-[39px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full ring-4 ring-[#040812] ${
                    idx === 0 ? 'bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]' : 'bg-slate-600'
                  }`}
                />

                <div className="surface-card rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-400">
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-white">
                          {edu.degree}
                        </h3>
                        <p className="mt-1 text-sm sm:text-base font-medium text-sky-300">
                          {edu.institution}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-1 text-xs font-mono text-slate-300">
                        <Calendar className="h-3.5 w-3.5 text-sky-400" />
                        {edu.period}
                      </span>
                      <span
                        className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-mono font-medium ${
                          edu.status === 'Pursuing'
                            ? 'border border-sky-400/30 bg-sky-500/15 text-sky-300'
                            : 'border border-slate-700 bg-slate-800/60 text-slate-300'
                        }`}
                      >
                        {edu.status === 'Pursuing'
                          ? `Expected Graduation: ${edu.expectedGraduation}`
                          : edu.status}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-slate-500" />
                    <span>{edu.location}</span>
                  </div>

                  <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                    {edu.summary}
                  </p>

                  {edu.coursework?.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="rounded-md border border-slate-800 bg-[#071022] px-2.5 py-1 text-xs font-mono text-slate-300"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
