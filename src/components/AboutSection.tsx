import { about } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="01"
          tag="About"
          title="About Me"
          subtitle="A decade of building data-driven, pixel-accurate interactive experiences — combined with modern React and full-stack JavaScript."
        />

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Narrative + Impact Metrics */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4 text-base leading-relaxed text-slate-300">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {about.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-white/[0.08] bg-[#0e121b] p-4 transition-colors hover:border-blue-500/30"
                >
                  <div className="font-mono text-2xl font-bold text-blue-400">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-xs font-semibold text-white">
                    {metric.label}
                  </div>
                  <div className="mt-0.5 text-[11px] leading-snug text-slate-500">
                    {metric.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Matrix */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0e121b] p-6">
              <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Technical Toolkit
              </h3>

              <div className="mt-6 space-y-6">
                {about.skillGroups.map((group) => (
                  <div key={group.category}>
                    <h4 className="mb-2.5 text-sm font-medium text-slate-200">
                      {group.category}
                    </h4>
                    <ul className="flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-slate-300 transition-colors hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-blue-200"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
