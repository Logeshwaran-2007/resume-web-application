import { useState } from 'react';
import {
  Download,
  Mail,
  Github,
  Linkedin,
  MapPin,
  Check,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

/**
 * Hero section with name, CSBS title, intro, profile image placeholder, CTAs, and social links.
 */
export default function Hero() {
  const { personal } = portfolioData;
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadClick = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2600);
  };

  const scrollToContact = (e) => {
    e.preventDefault();
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative scroll-mt-16 pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/10 px-3.5 py-1.5 text-xs font-medium text-sky-300 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
              </span>
              <span>{personal.availability}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              {personal.name}
            </h1>

            <p className="mt-4 text-lg sm:text-xl font-semibold bg-gradient-to-r from-sky-300 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
              {personal.title}
            </p>

            <p className="mt-5 max-w-xl text-base sm:text-lg text-slate-300/90 leading-relaxed">
              {personal.heroIntro}
            </p>

            <div className="mt-4 flex items-center gap-2 text-xs sm:text-sm text-slate-400">
              <MapPin className="h-4 w-4 text-sky-400 shrink-0" />
              <span>{personal.location}</span>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={personal.resumeUrl}
                download={personal.resumeFileName}
                onClick={handleDownloadClick}
                className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-sky-400 hover:to-blue-500 hover:shadow-sky-500/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                {downloaded ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Resume Downloaded</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" />
                    <span>Download Resume</span>
                  </>
                )}
              </a>

              <a
                href="#contact"
                onClick={scrollToContact}
                className="group inline-flex items-center gap-2.5 rounded-xl border border-slate-700/80 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-slate-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-slate-800/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <span>Contact Me</span>
                <ArrowRight className="h-4 w-4 text-sky-400 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex items-center gap-3">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-500 mr-1">
                Connect
              </span>
              <a
                href={personal.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/50 hover:text-sky-300"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={personal.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/50 hover:text-sky-300"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={personal.socials.email}
                aria-label="Send Email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/50 hover:text-sky-300"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Profile Placeholder */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative w-64 sm:w-72 md:w-80">
              {/* Ambient Electric Blue Glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-sky-500/20 via-blue-600/10 to-cyan-400/20 blur-2xl opacity-75"
              />
              <div className="relative rounded-2xl border border-sky-400/25 bg-[#091224] p-2.5 shadow-2xl">
                <div className="overflow-hidden rounded-xl border border-slate-800/90 bg-[#050a14] aspect-square">
                  <img
                    src={personal.avatar}
                    alt={`${personal.name} profile placeholder`}
                    className="h-full w-full object-cover"
                    loading="eager"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-1.5 pb-1">
                  <div>
                    <p className="text-xs font-semibold text-white">B.Tech CSBS</p>
                    <p className="text-[11px] font-mono text-slate-400">Class of 2028</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-md border border-sky-400/25 bg-sky-500/10 px-2 py-1 text-[11px] font-mono text-sky-300">
                    <Sparkles className="h-3 w-3" />
                    TCE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
