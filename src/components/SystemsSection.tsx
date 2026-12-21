import {
  ArrowUpRight,
  BookOpen,
  CalendarClock,
  Cpu,
  Database,
  Layers,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import { systems, type SystemItem } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const iconMap: Record<SystemItem['icon'], typeof Workflow> = {
  workflow: Workflow,
  cpu: Cpu,
  shield: ShieldCheck,
  database: Database,
  book: BookOpen,
  calendar: CalendarClock,
};

interface SystemsSectionProps {
  onNavigate: (path: string) => void;
}

export function SystemsSection({ onNavigate }: SystemsSectionProps) {
  return (
    <section
      id="systems"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="02"
          tag="Systems"
          title="Systems I Designed & Operate"
          subtitle="Production infrastructure built to schedule parallel AI coding seats, enforce two-pass quality and migration gates, and keep multi-repo delivery timelines live."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {systems.map((system) => {
            const Icon = iconMap[system.icon];
            return (
              <article
                key={system.id}
                className="group flex flex-col rounded-2xl border border-white/[0.08] bg-[#0e121b] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-950/25"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-500/10 text-blue-400 transition-colors group-hover:border-blue-400/50 group-hover:bg-blue-500/20">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-400">
                    {system.badge}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold text-white">
                  {system.name}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
                  {system.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Interactive Walkthrough & Field Notes Callout */}
        <div className="mt-8 flex flex-col justify-between gap-5 rounded-2xl border border-blue-500/25 bg-gradient-to-r from-[#0e1526] via-[#0d121d] to-[#0c1018] p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/15 text-blue-300">
              <Layers className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-[11px] tracking-wider text-blue-400 uppercase">
                Interactive Control Plane &amp; Field Notes
              </p>
              <h3 className="mt-1 text-base font-semibold text-white">
                Step through the live routing pipeline &amp; upgrade log
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Inspect risk-based model routing, two-pass gates, ticket specs,
                and ongoing Orchestrator &amp; Rig Dispatch upgrades on the blog.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <a
              href="/blog/agentic-delivery-control-plane"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/blog/agentic-delivery-control-plane');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0055fe] px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-500"
            >
              Try Interactive Walkthrough
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/blog');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
            >
              All Field Notes
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
