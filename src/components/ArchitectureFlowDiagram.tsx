import React from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';

interface PipelineStage {
  step: string;
  title: string;
  role: string;
  highlight?: boolean;
}

const PIPELINE_STAGES: PipelineStage[] = [
  {
    step: '01',
    title: 'AI MODEL',
    role: 'Proposes tool calls & parameters',
  },
  {
    step: '02',
    title: 'AIRLOCK GATEWAY',
    role: 'Terminates & authenticates requests',
    highlight: true,
  },
  {
    step: '03',
    title: 'POLICY ENGINE',
    role: 'Validates schemas & business rules',
    highlight: true,
  },
  {
    step: '04',
    title: 'APPROVAL / EXECUTION',
    role: 'Human sign-off or idempotent run',
  },
  {
    step: '05',
    title: 'BUSINESS SYSTEMS',
    role: 'ERP, payment, & ledger APIs',
  },
];

const CONTROL_GUARANTEES = [
  {
    code: '01',
    title: 'Identity and permissions.',
    detail: 'Short-lived, task-scoped credentials bound to each agent session and tool.',
  },
  {
    code: '02',
    title: 'Schema validation.',
    detail: 'Strict structural verification rejects malformed or hallucinated arguments.',
  },
  {
    code: '03',
    title: 'Policy enforcement.',
    detail: 'Deterministic financial caps, PII redaction, and operational thresholds.',
  },
  {
    code: '04',
    title: 'Idempotency.',
    detail: 'Durable execution keys prevent duplicate mutations across network retries.',
  },
  {
    code: '05',
    title: 'Audit logging.',
    detail: 'Cryptographically linked records of context, rule verdict, and human approval.',
  },
];

export const ArchitectureFlowDiagram: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Main Pipeline Flow Frame */}
      <div className="border border-black/15 bg-white p-5 transition-colors duration-150 dark:border-white/15 dark:bg-[#111114] sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 dark:border-white/10">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted dark:text-zinc-400">
            EXECUTION PIPELINE · REQUEST LIFECYCLE
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink dark:text-zinc-100">
            5 DETERMINISTIC STAGES
          </span>
        </div>

        {/* Responsive 5-stage connected pipeline */}
        <div
          className="grid grid-cols-1 items-stretch gap-3 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-0"
          role="list"
          aria-label="BergAegis execution architecture flow"
        >
          {PIPELINE_STAGES.map((stage, index) => (
            <React.Fragment key={stage.step}>
              <div
                role="listitem"
                className={`flex h-full flex-col justify-start border p-4 transition-colors duration-150 ${
                  stage.highlight
                    ? 'border-ink bg-ink text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-[#0B0B0D]'
                    : 'border-black/15 bg-surface-subtle text-ink hover:border-black/35 dark:border-white/15 dark:bg-[#17171B] dark:text-zinc-100 dark:hover:border-white/35'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[10.5px] tracking-[0.1em] ${
                      stage.highlight
                        ? 'text-zinc-300 dark:text-zinc-600'
                        : 'text-ink-muted dark:text-zinc-400'
                    }`}
                  >
                    STAGE {stage.step}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      stage.highlight
                        ? 'bg-white dark:bg-[#0B0B0D]'
                        : 'bg-ink/40 dark:bg-zinc-400'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-4 flex flex-1 flex-col">
                  <h3 className="font-mono text-[12px] font-medium leading-[1.35] tracking-[0.04em] lg:min-h-[34px]">
                    {stage.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-[12.5px] leading-snug ${
                      stage.highlight
                        ? 'text-zinc-300 dark:text-zinc-700'
                        : 'text-ink-muted dark:text-zinc-400'
                    }`}
                  >
                    {stage.role}
                  </p>
                </div>
              </div>

              {index < PIPELINE_STAGES.length - 1 && (
                <div
                  className="flex items-center justify-center py-0.5 text-ink-muted dark:text-zinc-400 lg:px-2 lg:py-0"
                  aria-hidden="true"
                >
                  <ArrowDown className="h-4 w-4 lg:hidden" />
                  <ArrowRight className="hidden h-4 w-4 lg:block" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Supporting Controls Layer Matrix */}
        <div className="mt-8 border-t border-black/15 pt-6 dark:border-white/15">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted dark:text-zinc-400">
              INVARIANTS ENFORCED ACROSS THE PIPELINE
            </span>
          </div>
          <div className="grid grid-cols-1 gap-px border border-black/15 bg-black/15 dark:border-white/15 dark:bg-white/15 sm:grid-cols-2 lg:grid-cols-5">
            {CONTROL_GUARANTEES.map((item, idx) => (
              <div
                key={item.code}
                className={`bg-white p-4 dark:bg-[#17171B] ${
                  idx === CONTROL_GUARANTEES.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <span className="font-mono text-[11px] text-ink-muted dark:text-zinc-400">
                  {item.code}
                </span>
                <h4 className="mt-2 text-[14px] font-semibold text-ink dark:text-zinc-100">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-muted dark:text-zinc-400">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
