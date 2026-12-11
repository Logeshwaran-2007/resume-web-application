import { useEffect, useState } from 'react';
import {
  BookOpen,
  Droplets,
  Activity,
  Github,
  ExternalLink,
  ArrowUpRight,
  X,
  CheckCircle2,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const projectIconMap = {
  BookOpen,
  Droplets,
  Activity,
};

/**
 * Interactive Projects showcase with preview cards, links, and detail inspection modal.
 */
export default function Projects() {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="scroll-mt-20 py-20 sm:py-24 border-t border-slate-800/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            index="04."
            title="Featured Projects"
            subtitle="Selected software and IoT engineering builds demonstrating full-stack architecture and hardware-software integration."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => {
            const Icon = projectIconMap[project.iconName] || BookOpen;
            return (
              <Reveal key={project.id} delay={idx * 90}>
                <article className="surface-card group h-full rounded-2xl overflow-hidden flex flex-col">
                  {/* Interactive Image Preview */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="relative block w-full overflow-hidden bg-[#060d1c] border-b border-slate-800/80 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    aria-label={`Inspect details for ${project.title}`}
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden">
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-[#050b18]/85 px-2.5 py-1 text-[11px] font-mono text-sky-300 backdrop-blur-sm">
                      <Icon className="h-3.5 w-3.5" />
                      <span>{project.category}</span>
                    </div>
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#050b18]/85 px-2.5 py-1 text-[11px] font-medium text-slate-200 opacity-0 transition-opacity duration-200 group-hover:opacity-100 backdrop-blur-sm">
                      <span>Details</span>
                      <ArrowUpRight className="h-3 w-3 text-sky-400" />
                    </span>
                  </button>

                  {/* Card Body */}
                  <div className="p-6 flex flex-1 flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs font-mono text-sky-400/90">
                        {project.subtitle}
                      </p>
                      <p className="mt-3 text-sm text-slate-300/90 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-6">
                      {/* Tech Pills */}
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-slate-800 bg-[#081226] px-2.5 py-1 text-[11px] font-mono text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Links */}
                      <div className="flex items-center justify-between pt-4 border-t border-slate-800/80">
                        <div className="flex items-center gap-3">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-sky-300 transition-colors"
                          >
                            <Github className="h-4 w-4" />
                            <span>GitHub</span>
                          </a>
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-sky-300 transition-colors"
                          >
                            <ExternalLink className="h-4 w-4" />
                            <span>Live Demo</span>
                          </a>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="text-xs font-mono text-sky-400 hover:text-sky-300 transition-colors focus:outline-none focus-visible:underline"
                        >
                          Overview →
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl border border-sky-400/25 bg-[#081020] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/8] w-full bg-[#050a14] border-b border-slate-800">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#040812]/80 text-slate-200 hover:border-sky-400/50 hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              <span className="inline-block rounded-md border border-sky-400/25 bg-sky-500/10 px-2.5 py-1 text-xs font-mono text-sky-300">
                {selectedProject.category}
              </span>
              <h3 id="project-modal-title" className="mt-3 text-2xl font-bold text-white">
                {selectedProject.title}
              </h3>
              <p className="mt-1 text-sm font-mono text-sky-400">
                {selectedProject.subtitle}
              </p>
              <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                {selectedProject.description}
              </p>

              {selectedProject.highlights?.length > 0 && (
                <ul className="mt-5 space-y-2">
                  {selectedProject.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-slate-300"
                    >
                      <CheckCircle2 className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-800 bg-[#0b172e] px-2.5 py-1 text-xs font-mono text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 pt-5 border-t border-slate-800">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:border-sky-400/50 transition-colors"
                >
                  <Github className="h-4 w-4 text-sky-400" />
                  <span>View Source</span>
                </a>
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:from-sky-400 hover:to-blue-500 transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Open Live Demo</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
