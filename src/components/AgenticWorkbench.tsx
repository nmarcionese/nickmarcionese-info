import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  FileCode2,
  GitBranch,
  Layers,
  ShieldCheck,
  Terminal,
  UserCheck,
} from 'lucide-react';
import {
  deliveryScenarios,
  type RiskTier,
} from '../data/deliveryWorkbench';

const riskStyles: Record<
  RiskTier,
  { badge: string; dot: string; activeTab: string }
> = {
  high: {
    badge: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
    dot: 'bg-amber-400',
    activeTab: 'border-amber-400/50 bg-amber-500/10 text-white',
  },
  standard: {
    badge: 'border-blue-500/30 bg-blue-500/10 text-blue-300',
    dot: 'bg-blue-400',
    activeTab: 'border-blue-400/60 bg-blue-500/15 text-white',
  },
  low: {
    badge: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    dot: 'bg-emerald-400',
    activeTab: 'border-emerald-400/50 bg-emerald-500/10 text-white',
  },
};

export function AgenticWorkbench() {
  const [scenarioId, setScenarioId] = useState(deliveryScenarios[0].id);
  const [stageIndex, setStageIndex] = useState(0);
  const [specTab, setSpecTab] = useState<'ticket' | 'gates'>('ticket');

  const scenario =
    deliveryScenarios.find((item) => item.id === scenarioId) ??
    deliveryScenarios[0];
  const activeStage = scenario.stages[stageIndex] ?? scenario.stages[0];
  const risk = riskStyles[scenario.riskTier];

  const handleSelectScenario = (nextId: string) => {
    setScenarioId(nextId);
    setStageIndex(0);
  };

  return (
    <div className="mb-12 overflow-hidden rounded-2xl border border-white/10 bg-[#0c1019] shadow-2xl shadow-black/40">
      {/* Workbench Window Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-white/[0.02] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
          </div>
          <span className="ml-1 font-mono text-xs font-medium text-slate-300">
            agentic-delivery-control-plane
          </span>
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/25 bg-blue-500/10 px-2.5 py-0.5 text-blue-300">
            <Layers className="h-3 w-3" aria-hidden="true" />
            Interactive Walkthrough
          </span>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        {/* Step 1: Risk & Model Router Scenario Selector */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[11px] tracking-wider text-blue-400 uppercase">
              1. Pick a Work Type — Risk &amp; Model Router
            </p>
            <p className="mt-0.5 text-xs text-slate-400">
              See how model tier, worktree isolation, review gates, and ticket specs adapt by risk.
            </p>
          </div>
          <span
            className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${risk.badge}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${risk.dot}`} />
            {scenario.riskLabel}
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Work type routing scenarios"
          className="mt-4 grid grid-cols-2 gap-2.5 lg:grid-cols-4"
        >
          {deliveryScenarios.map((item) => {
            const isSelected = item.id === scenario.id;
            const itemRisk = riskStyles[item.riskTier];
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectScenario(item.id)}
                className={`flex flex-col items-start rounded-xl border px-3.5 py-2.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                  isSelected
                    ? itemRisk.activeTab
                    : 'border-white/[0.07] bg-white/[0.02] text-slate-400 hover:border-white/20 hover:bg-white/[0.04] hover:text-slate-200'
                }`}
              >
                <span className="flex items-center gap-2 text-xs font-semibold">
                  <span className={`h-1.5 w-1.5 rounded-full ${itemRisk.dot}`} />
                  {item.shortLabel}
                </span>
                <span className="mt-1 line-clamp-1 font-mono text-[11px] text-slate-400">
                  {item.modelRoute.split(' (')[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Live Routing Summary Strip */}
        <div className="mt-4 grid gap-2.5 rounded-xl border border-white/[0.07] bg-[#080b12] p-3.5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-start gap-2.5">
            <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
            <div>
              <div className="font-mono text-[10px] tracking-wider text-slate-500 uppercase">
                Model Route
              </div>
              <div className="mt-0.5 text-xs font-medium text-slate-200">
                {scenario.modelRoute}
              </div>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <GitBranch className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
            <div>
              <div className="font-mono text-[10px] tracking-wider text-slate-500 uppercase">
                Execution Seat
              </div>
              <div className="mt-0.5 text-xs font-medium text-slate-200">
                {scenario.seatMode}
              </div>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
            <div>
              <div className="font-mono text-[10px] tracking-wider text-slate-500 uppercase">
                Migration Gate
              </div>
              <div className="mt-0.5 text-xs font-medium text-slate-200">
                {scenario.migrationGate}
              </div>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
            <div>
              <div className="font-mono text-[10px] tracking-wider text-slate-500 uppercase">
                Human-in-the-Loop
              </div>
              <div className="mt-0.5 text-xs font-medium text-slate-200">
                {scenario.humanApproval}
              </div>
            </div>
          </div>
        </div>

        {/* Step 2: Interactive 6-Stage Delivery Pipeline */}
        <div className="mt-6">
          <p className="font-mono text-[11px] tracking-wider text-blue-400 uppercase">
            2. Inspect Any Pipeline Stage — End-to-End Flow
          </p>

          <div
            role="tablist"
            aria-label="Delivery pipeline stages"
            className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
          >
            {scenario.stages.map((stage, idx) => {
              const isActive = idx === stageIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setStageIndex(idx)}
                  className={`group relative flex flex-col rounded-xl border p-3 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                    isActive
                      ? 'border-blue-500/60 bg-blue-500/15 shadow-lg shadow-blue-950/30'
                      : 'border-white/[0.07] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-[11px] font-semibold ${
                        isActive ? 'text-blue-300' : 'text-slate-500'
                      }`}
                    >
                      {stage.step}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive ? 'bg-blue-400' : 'bg-slate-700 group-hover:bg-slate-500'
                      }`}
                    />
                  </div>
                  <span
                    className={`mt-1.5 text-xs font-semibold leading-snug ${
                      isActive ? 'text-white' : 'text-slate-300'
                    }`}
                  >
                    {stage.label}
                  </span>
                  <span className="mt-1 font-mono text-[10px] text-slate-500">
                    {stage.system}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Split Inspector — Active Stage Details + Anatomy of an Agent-Ready Ticket */}
        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          {/* Left: Selected Stage Deep-Dive */}
          <div className="flex min-w-0 flex-col rounded-xl border border-white/[0.08] bg-[#090d16] p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-blue-500/15 px-2 py-0.5 font-mono text-xs font-semibold text-blue-300">
                  Stage {activeStage.step}
                </span>
                <h3 className="text-base font-semibold text-white">
                  {activeStage.label}
                </h3>
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                {activeStage.system}
              </span>
            </div>

            <p className="mt-1 font-mono text-xs text-emerald-300/90">
              ● {activeStage.statusText}
            </p>

            <p className="mt-3.5 text-sm leading-relaxed text-slate-300">
              {activeStage.summary}
            </p>

            <div className="mt-5 space-y-2">
              <div className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                Automated Guardrails
              </div>
              <ul className="space-y-2">
                {activeStage.guardrails.map((guardrail) => (
                  <li
                    key={guardrail}
                    className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400"
                      aria-hidden="true"
                    />
                    <span>{guardrail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto pt-5">
              <div className="flex items-start gap-2.5 rounded-lg border border-emerald-500/20 bg-emerald-500/[0.06] p-3">
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                <div className="text-xs leading-relaxed text-emerald-200/90">
                  <span className="font-semibold text-emerald-300">
                    Human Gate:{' '}
                  </span>
                  {activeStage.humanGate}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Anatomy of an Agent-Ready Ticket */}
          <div className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#090d16] lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5 sm:px-4">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSpecTab('ticket')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[11px] transition-colors sm:px-2.5 ${
                    specTab === 'ticket'
                      ? 'bg-blue-500/15 text-blue-300'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <FileCode2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  ticket.spec.yaml
                </button>
                <button
                  type="button"
                  onClick={() => setSpecTab('gates')}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[11px] transition-colors sm:px-2.5 ${
                    specTab === 'gates'
                      ? 'bg-blue-500/15 text-blue-300'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Terminal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  gates.policy.json
                </button>
              </div>
              <span className="font-mono text-[11px] text-slate-500">
                {scenario.ticketSpec.id}
              </span>
            </div>

            <div className="flex-1 p-4 font-mono text-xs leading-6">
              {specTab === 'ticket' ? (
                <div className="space-y-2.5 text-slate-300">
                  <div>
                    <span className="text-slate-500">ticket_id:</span>{' '}
                    <span className="text-blue-300">{scenario.ticketSpec.id}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">epic:</span>{' '}
                    <span className="text-slate-200">
                      &quot;{scenario.ticketSpec.epic}&quot;
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">allowed_paths:</span>
                    <ul className="mt-1 space-y-1 pl-3 text-emerald-300/90 sm:pl-4">
                      {scenario.ticketSpec.allowedPaths.map((path) => (
                        <li key={path} className="flex items-start gap-1.5">
                          <span className="shrink-0 text-slate-600">-</span>
                          <span className="break-all">{path}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <span className="text-slate-500">acceptance_criteria:</span>
                    <ul className="mt-1 space-y-1 pl-3 text-slate-300 sm:pl-4">
                      {scenario.ticketSpec.acceptanceCriteria.map((item) => (
                        <li key={item} className="flex items-start gap-1.5">
                          <span className="shrink-0 text-slate-600">-</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <span className="text-slate-500">executable_check:</span>
                    <div className="mt-1 overflow-x-auto rounded-lg border border-white/[0.07] bg-black/40 px-3 py-2 text-[11px] text-blue-300">
                      <span className="break-words">$ {scenario.ticketSpec.executableCheck}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-1.5 break-words text-slate-300">
                  <div className="text-slate-500">&#123;</div>
                  <div className="pl-4">
                    <span className="text-blue-300">&quot;risk_tier&quot;</span>:{' '}
                    <span className="text-amber-300">&quot;{scenario.riskLabel}&quot;</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-blue-300">&quot;model_route&quot;</span>:{' '}
                    <span className="text-emerald-300">&quot;{scenario.modelRoute}&quot;</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-blue-300">&quot;budget_guard&quot;</span>:{' '}
                    <span className="text-emerald-300">&quot;{scenario.budgetProfile}&quot;</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-blue-300">&quot;review_policy&quot;</span>:{' '}
                    <span className="text-emerald-300">&quot;{scenario.reviewPolicy}&quot;</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-blue-300">&quot;max_fix_rounds&quot;</span>:{' '}
                    <span className="text-purple-300">{scenario.ticketSpec.maxFixRounds}</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-blue-300">&quot;migration_gate&quot;</span>:{' '}
                    <span className="text-emerald-300">&quot;{scenario.migrationGate}&quot;</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-blue-300">&quot;human_signoff&quot;</span>:{' '}
                    <span className="text-emerald-300">&quot;{scenario.humanApproval}&quot;</span>
                  </div>
                  <div className="text-slate-500">&#125;</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
