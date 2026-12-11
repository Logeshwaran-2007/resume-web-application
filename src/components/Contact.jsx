import { useState } from 'react';
import {
  Mail,
  Linkedin,
  Github,
  Copy,
  Check,
  Send,
  AlertCircle,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

/**
 * Contact section with direct links, clipboard copy, and validated contact form.
 */
export default function Contact() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = personal.socials.email;
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please fill in your name, email, and message before sending.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
  };

  const mailtoDraftHref = `mailto:${personal.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${formData.name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
  )}`;

  const handleReset = () => {
    setFormData({ name: '', email: '', message: '' });
    setSubmitted(false);
    setError('');
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-24 border-t border-slate-800/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            index="06."
            title="Get In Touch"
            subtitle="Interested in collaborating on software engineering, IoT prototypes, or internship opportunities? Let's connect."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Direct Channels */}
          <Reveal className="lg:col-span-5 space-y-4">
            <div className="surface-card rounded-2xl p-6">
              <p className="text-xs font-mono uppercase tracking-wider text-sky-400">
                Direct Contact
              </p>
              <h3 className="mt-2 text-lg font-bold text-white">
                Open for Internships &amp; Technical Collaborations
              </h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                Feel free to reach out directly via email or connect with me on LinkedIn and GitHub.
              </p>

              <div className="mt-6 space-y-3">
                {/* Email Card */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#071022] p-3.5">
                  <a
                    href={personal.socials.email}
                    className="flex items-center gap-3 min-w-0 group"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky-400/25 bg-sky-500/10 text-sky-400">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono text-slate-400">Email</p>
                      <p className="truncate text-sm font-medium text-slate-100 group-hover:text-sky-300 transition-colors">
                        {personal.email}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900 text-slate-300 hover:border-sky-400/50 hover:text-sky-300 transition-colors"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>

                {/* LinkedIn */}
                <a
                  href={personal.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-slate-800 bg-[#071022] p-3.5 transition-colors hover:border-sky-400/40 group"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky-400/25 bg-sky-500/10 text-sky-400">
                    <Linkedin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-mono text-slate-400">LinkedIn</p>
                    <p className="text-sm font-medium text-slate-100 group-hover:text-sky-300 transition-colors">
                      Connect professionally
                    </p>
                  </div>
                </a>

                {/* GitHub */}
                <a
                  href={personal.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-slate-800 bg-[#071022] p-3.5 transition-colors hover:border-sky-400/40 group"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky-400/25 bg-sky-500/10 text-sky-400">
                    <Github className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-mono text-slate-400">GitHub</p>
                    <p className="text-sm font-medium text-slate-100 group-hover:text-sky-300 transition-colors">
                      Explore repositories &amp; code
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Contact Form */}
          <Reveal delay={100} className="lg:col-span-7">
            <div className="surface-card rounded-2xl p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-white">
                    Message Ready to Send
                  </h3>
                  <p className="mt-2 mx-auto max-w-md text-sm text-slate-300 leading-relaxed">
                    Thank you, <span className="text-white font-medium">{formData.name}</span>. Your message has been prepared. Click below to open it in your default email app, or send another note.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={mailtoDraftHref}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white hover:from-sky-400 hover:to-blue-500 transition-colors"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-medium text-slate-200 hover:border-sky-400/50 transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-slate-800 bg-[#060d1d] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-slate-800 bg-[#060d1d] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about an opportunity, project idea, or question..."
                      className="w-full rounded-xl border border-slate-800 bg-[#060d1d] px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-400 resize-y"
                    />
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs sm:text-sm text-rose-300"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-1">
                    <p className="text-xs text-slate-400">
                      Typically replies within 24 hours.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-sky-400 hover:to-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
