import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { GitHubIcon } from './SocialIcons';

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="03"
          tag="Portfolio"
          title="Things I've Built"
          subtitle="Selected full-stack web apps, interactive front-end builds, and personal engineering projects."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0e121b] transition-all duration-200 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-950/30"
            >
              {/* Framed Project Visual */}
              <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-white/[0.07] bg-[#090d16] p-4">
                <div
                  className={`flex h-full w-full items-center justify-center overflow-hidden rounded-xl ${
                    project.imageBg === 'light'
                      ? 'bg-slate-200/95 p-4 ring-1 ring-white/10'
                      : 'bg-[#0b101b] p-2'
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <span className="font-mono text-[11px] tracking-wider text-blue-400 uppercase">
                  {project.category}
                </span>

                <h3 className="mt-1.5 text-xl font-semibold text-white">
                  {project.title}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
                  {project.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                {(project.githubUrl || project.liveUrl) && (
                  <div className="mt-6 flex items-center gap-3 border-t border-white/[0.06] pt-4">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-white"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>Source Code</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
