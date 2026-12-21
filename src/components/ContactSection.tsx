import { useState } from 'react';
import { Check, Copy, FileText, Mail } from 'lucide-react';
import { profile } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.socials.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.socials.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="04"
          tag="Contact"
          title="Let's Connect"
          subtitle="Interested in collaborating, talking agentic engineering workflows, or just want to say hello? Reach out anytime."
        />

        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0f1523] via-[#0d111a] to-[#0a0d14] p-8 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-blue-600/15 blur-3xl"
          />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="font-mono text-xs text-blue-400">
                {profile.location}
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Ready to build something great together.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                The quickest way to reach me is via email or LinkedIn. You can
                also grab a PDF copy of my resume directly below.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
              <a
                href={`mailto:${profile.socials.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0055fe] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email {profile.socials.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-6 py-3 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-white/25 hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    Copied to clipboard
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    Copy email address
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="relative mt-8 flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-6 text-sm">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
            <span className="text-slate-700" aria-hidden="true">
              /
            </span>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
            </a>
            <span className="text-slate-700" aria-hidden="true">
              /
            </span>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-white"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Resume PDF
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
