import { ArrowLeft, ArrowUpRight, CheckCircle2, Info, Layers, Wrench } from 'lucide-react';
import { blogPosts, type BlogPost, type UpgradeTrack } from '../data/blog';
import { AgenticWorkbench } from './AgenticWorkbench';

interface BlogPostPageProps {
  post: BlogPost;
  onNavigate: (path: string) => void;
}

const trackStatusStyle: Record<UpgradeTrack['status'], string> = {
  Active: 'border-blue-500/35 bg-blue-500/15 text-blue-300',
  Planned: 'border-amber-500/35 bg-amber-500/10 text-amber-300',
  Baseline: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
};

export function BlogPostPage({ post, onNavigate }: BlogPostPageProps) {
  const otherPosts = blogPosts.filter((item) => item.slug !== post.slug);

  return (
    <article className="relative pt-28 pb-24 sm:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 hero-spotlight"
      />

      <div className="relative mx-auto max-w-5xl px-6">
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('/blog')}
            className="inline-flex items-center gap-2 font-mono text-xs text-slate-400 transition-colors hover:text-blue-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Field Notes
          </button>
          <span className="text-slate-700" aria-hidden="true">
            /
          </span>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="font-mono text-xs text-slate-500 transition-colors hover:text-slate-300"
          >
            Portfolio Home
          </button>
        </div>

        {/* Post Header */}
        <header className="mt-8 border-b border-white/[0.08] pb-8">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-0.5 text-blue-300">
              {post.includeWorkbench ? (
                <Layers className="h-3 w-3" aria-hidden="true" />
              ) : (
                <Wrench className="h-3 w-3" aria-hidden="true" />
              )}
              {post.category}
            </span>
            <span className="text-slate-500">{post.date}</span>
            <span className="text-slate-700">·</span>
            <span className="text-slate-400">{post.readTime}</span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {post.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {post.subtitle}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        {/* Embedded Interactive Control Plane (Post #1) */}
        {post.includeWorkbench && (
          <div className="mt-10">
            <AgenticWorkbench />
          </div>
        )}

        {/* Narrative Sections */}
        <div className="mt-10 space-y-10">
          {post.sections.map((section) => (
            <section key={section.heading} className="max-w-3xl">
              <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                {section.heading}
              </h2>

              <div className="mt-3.5 space-y-4 text-base leading-relaxed text-slate-300">
                {section.body.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-4 space-y-2.5">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.callout && (
                <div className="mt-5 flex items-start gap-3 rounded-xl border border-blue-500/25 bg-blue-500/[0.07] p-4">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                    aria-hidden="true"
                  />
                  <div className="text-sm leading-relaxed text-slate-200">
                    <span className="font-mono text-xs font-semibold tracking-wider text-blue-300 uppercase">
                      {section.callout.label}:{' '}
                    </span>
                    {section.callout.text}
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Upgrade Tracks Table / Cards (Post #2) */}
        {post.upgradeTracks && post.upgradeTracks.length > 0 && (
          <section className="mt-12 border-t border-white/[0.08] pt-10">
            <div className="mb-6">
              <p className="font-mono text-xs tracking-wider text-blue-400 uppercase">
                Workstation Fleet Roadmap
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
                Orchestrator, Rig &amp; Workflow Upgrade Tracks
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {post.upgradeTracks.map((track) => (
                <div
                  key={track.area}
                  className="flex flex-col rounded-2xl border border-white/[0.08] bg-[#0e121b] p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base font-semibold text-white">
                      {track.area}
                    </h3>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${trackStatusStyle[track.status]}`}
                    >
                      {track.status}
                    </span>
                  </div>

                  <div className="mt-4 space-y-3 text-sm">
                    <div>
                      <div className="font-mono text-[10px] tracking-wider text-slate-500 uppercase">
                        Current Baseline
                      </div>
                      <p className="mt-1 leading-relaxed text-slate-300">
                        {track.current}
                      </p>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] tracking-wider text-blue-400 uppercase">
                        Target Upgrade
                      </div>
                      <p className="mt-1 leading-relaxed text-slate-200">
                        {track.nextUpgrade}
                      </p>
                    </div>
                  </div>

                  <div className="mt-auto pt-4">
                    <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 font-mono text-[11px] text-slate-400">
                      {track.notes}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Continue Reading */}
        {otherPosts.length > 0 && (
          <section className="mt-16 border-t border-white/[0.08] pt-10">
            <p className="font-mono text-xs tracking-wider text-slate-400 uppercase">
              Continue Reading
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {otherPosts.map((other) => (
                <a
                  key={other.slug}
                  href={`/blog/${other.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${other.slug}`);
                  }}
                  className="group rounded-xl border border-white/[0.08] bg-[#0e121b] p-5 transition-colors hover:border-blue-500/40"
                >
                  <span className="font-mono text-[11px] text-blue-400">
                    {other.category}
                  </span>
                  <h3 className="mt-1.5 flex items-center justify-between gap-2 text-base font-semibold text-white group-hover:text-blue-200">
                    <span>{other.title}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-blue-300" />
                  </h3>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
