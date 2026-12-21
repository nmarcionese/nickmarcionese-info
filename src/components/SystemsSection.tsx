import {
  BookOpen,
  CalendarClock,
  Cpu,
  Database,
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

export function SystemsSection() {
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
      </div>
    </section>
  );
}
