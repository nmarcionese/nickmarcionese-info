import { ArrowLeft, ArrowUpRight, BookOpen, Layers, Wrench } from 'lucide-react';
import { blogPosts } from '../data/blog';

interface BlogIndexPageProps {
  onNavigate: (path: string) => void;
}

export function BlogIndexPage({ onNavigate }: BlogIndexPageProps) {
  const featuredPost = blogPosts.find((p) => p.featured) ?? blogPosts[0];
  const fieldNotes = blogPosts.filter((p) => p.slug !== featuredPost.slug);

  return (
    <section className="relative pt-28 pb-24 sm:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-grid-pattern [mask-image:radial-gradient(ellipse_70%_70%_at_50%_0%,#000_30%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 hero-spotlight"
      />

      <div className="relative mx-auto max-w-5xl px-6">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 font-mono text-xs text-slate-400 transition-colors hover:text-blue-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to portfolio
        </button>

        <div className="mt-6">
          <div className="mb-3 flex items-center gap-3 font-mono text-xs tracking-wider text-blue-400 uppercase">
            <span>#Field-Notes</span>
            <span className="h-px max-w-24 flex-1 bg-gradient-to-r from-blue-500/50 to-transparent" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Blog &amp; Field Notes
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            Interactive architecture walkthroughs and living engineering notes on
            operating and upgrading Orchestrator, Rig Dispatch, and multi-agent
            delivery workflows.
          </p>
        </div>

        {/* Featured Interactive Article */}
        <div className="mt-12">
          <p className="mb-3 font-mono text-xs tracking-wider text-blue-400 uppercase">
            Featured Interactive Walkthrough
          </p>
          <article className="group relative overflow-hidden rounded-2xl border border-blue-500/30 bg-gradient-to-br from-[#0f1626] via-[#0d121d] to-[#0a0d14] p-7 transition-all hover:border-blue-400/60 hover:shadow-2xl hover:shadow-blue-950/30 sm:p-8">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/35 bg-blue-500/15 px-3 py-0.5 text-blue-300">
                <Layers className="h-3 w-3" aria-hidden="true" />
                {featuredPost.category}
              </span>
              <span className="text-slate-500">{featuredPost.date}</span>
              <span className="text-slate-600">·</span>
              <span className="text-slate-400">{featuredPost.readTime}</span>
            </div>

            <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              <a
                href={`/blog/${featuredPost.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/blog/${featuredPost.slug}`);
                }}
                className="transition-colors group-hover:text-blue-200 focus-visible:outline-none"
              >
                {featuredPost.title}
              </a>
            </h2>

            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {featuredPost.subtitle}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {featuredPost.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-6">
              <a
                href={`/blog/${featuredPost.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/blog/${featuredPost.slug}`);
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0055fe] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-500"
              >
                Launch Interactive Walkthrough
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>

        {/* Upgrades & Field Notes Index */}
        <div className="mt-14">
          <div className="mb-4 flex items-center gap-2 font-mono text-xs tracking-wider text-slate-400 uppercase">
            <Wrench className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
            Upgrades &amp; Field Notes
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {fieldNotes.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col rounded-2xl border border-white/[0.08] bg-[#0e121b] p-6 transition-all hover:-translate-y-0.5 hover:border-blue-500/40"
              >
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-400">
                  <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
                    <BookOpen className="h-3 w-3" aria-hidden="true" />
                    {post.category}
                  </span>
                  <span>{post.date}</span>
                </div>

                <h3 className="mt-4 text-xl font-semibold text-white group-hover:text-blue-200">
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${post.slug}`);
                    }}
                  >
                    {post.title}
                  </a>
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
                  {post.subtitle}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 border-t border-white/[0.06] pt-4">
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/blog/${post.slug}`);
                    }}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
                  >
                    Read field notes
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
