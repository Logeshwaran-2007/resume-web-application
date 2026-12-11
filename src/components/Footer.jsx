import { Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

/**
 * Minimalist footer with quick links and copyright.
 */
export default function Footer() {
  const { personal } = portfolioData;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/70 bg-[#03060f] py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold text-white">
            {personal.name}
            <span className="text-sky-400"> • </span>
            <span className="font-normal text-slate-400">B.Tech CSBS</span>
          </p>
          <p className="mt-1 text-xs text-slate-500">
            © {currentYear} {personal.name}. Built with React &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={personal.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/60 text-slate-400 hover:border-sky-400/40 hover:text-sky-300 transition-colors"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={personal.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/60 text-slate-400 hover:border-sky-400/40 hover:text-sky-300 transition-colors"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={personal.socials.email}
            aria-label="Email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/60 text-slate-400 hover:border-sky-400/40 hover:text-sky-300 transition-colors"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
