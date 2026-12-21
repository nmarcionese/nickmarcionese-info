import { ArrowDownRight, FileText, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* Subtle architectural background layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000_40%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-spotlight"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Primary Hero Copy */}
          <div className="lg:col-span-7">
            {profile.availability.show && (
              <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {profile.availability.label}
              </div>
            )}

            <p className="font-mono text-xs tracking-wider text-blue-400 uppercase sm:text-sm">
              {profile.company} · {profile.department}
            </p>

            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              {profile.name}
            </h1>

            <p className="mt-5 text-xl font-medium leading-snug text-slate-200 sm:text-2xl">
              {profile.headline}
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              {profile.subheadline}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#systems"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0055fe] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-500 hover:shadow-blue-500/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                Explore Systems
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-5 py-3 text-sm font-medium text-slate-200 transition-all hover:border-white/25 hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <FileText className="h-4 w-4 text-blue-400" aria-hidden="true" />
                Resume PDF
              </a>
            </div>

            {/* Social Row */}
            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-slate-400">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 transition-colors hover:border-blue-500/40 hover:text-white"
              >
                <GitHubIcon className="h-4 w-4 text-slate-300" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 transition-colors hover:border-blue-500/40 hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4 text-slate-300" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${profile.socials.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 transition-colors hover:border-blue-500/40 hover:text-white"
              >
                <Mail className="h-4 w-4 text-slate-300" aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Right Column: Developer Profile Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0e121b]/90 shadow-2xl shadow-black/50 backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-4 py-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                </div>
                <span className="font-mono text-xs text-slate-500">
                  profile.config.ts
                </span>
                <span className="font-mono text-[11px] text-blue-400/90">
                  {profile.monogram}
                </span>
              </div>

              <div className="p-6 font-mono text-xs leading-6 sm:text-sm sm:leading-7">
                <div className="text-slate-500">
                  <span className="text-blue-400">export const</span>{' '}
                  <span className="text-slate-100">profile</span> = &#123;
                </div>
                <div className="mt-1 space-y-1.5 pl-4">
                  {profile.quickFacts.map((fact) => (
                    <div key={fact.label} className="flex flex-wrap gap-x-2">
                      <span className="text-slate-400">{fact.label}:</span>
                      <span className="text-emerald-300">
                        &apos;{fact.value}&apos;
                        <span className="text-slate-600">,</span>
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-1 text-slate-500">&#125;;</div>
              </div>

              <div className="flex items-center justify-between border-t border-white/[0.07] bg-white/[0.02] px-5 py-3 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                  {profile.location}
                </span>
                <a
                  href="#contact"
                  className="font-mono text-blue-400 transition-colors hover:text-blue-300"
                >
                  Say hello →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
