import { MapPin } from 'lucide-react';
import { experience } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="02"
          tag="Experience"
          title="Career Progression"
          subtitle="Started as a Junior Production Engineer and earned four consecutive promotions through company growth, reorganization, and two acquisitions."
        />

        <div className="relative ml-2 border-l border-white/10 pl-7 sm:ml-4 sm:pl-10">
          <ol className="space-y-8">
            {experience.map((role, index) => {
              const isFeatured = Boolean(role.highlights && role.highlights.length > 0);
              return (
                <li key={`${role.company}-${role.title}-${role.period}`} className="relative">
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[35px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border sm:-left-[47px] ${
                      index === 0
                        ? 'border-blue-400 bg-[#0055fe] shadow-[0_0_12px_rgba(0,85,254,0.8)]'
                        : isFeatured
                          ? 'border-blue-500/60 bg-blue-500/30'
                          : 'border-white/20 bg-[#0e121b]'
                    }`}
                  />

                  <article
                    className={`rounded-2xl border transition-colors ${
                      isFeatured
                        ? 'border-white/[0.09] bg-[#0e121b] p-6 hover:border-blue-500/30'
                        : 'border-white/[0.06] bg-[#0c1018]/70 px-5 py-4 hover:border-white/15'
                    }`}
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          {role.title}{' '}
                          <span className="font-mono text-base font-medium text-blue-400">
                            @{role.company}
                          </span>
                        </h3>
                        {role.location && (
                          <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-500">
                            <MapPin className="h-3 w-3" aria-hidden="true" />
                            {role.location}
                          </p>
                        )}
                      </div>

                      <time className="shrink-0 font-mono text-xs text-slate-400">
                        {role.period}
                      </time>
                    </div>

                    {role.summary && (
                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {role.summary}
                      </p>
                    )}

                    {role.highlights && role.highlights.length > 0 && (
                      <ul className="mt-4 space-y-2.5">
                        {role.highlights.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-400"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400/80"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {role.tags && role.tags.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {role.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-md border border-blue-500/20 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] text-blue-300"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
