import React from 'react';
import { ShieldAlert, EyeOff, Ban, UserCheck, PauseCircle } from 'lucide-react';

interface InspectionFinding {
  id: string;
  label: string;
  detail: string;
  code: string;
  icon: React.ComponentType<{ className?: string }>;
}

const FINDINGS: InspectionFinding[] = [
  {
    id: 'intercepted',
    label: 'Request intercepted.',
    detail: 'Captured outbound tool call from finance-agent-07 prior to gateway dispatch.',
    code: 'INTERCEPT',
    icon: ShieldAlert,
  },
  {
    id: 'redacted',
    label: 'Customer SSN redacted.',
    detail: 'Sensitive PII token masked automatically before policy & audit logging.',
    code: 'PII_MASK',
    icon: EyeOff,
  },
  {
    id: 'limit',
    label: 'Refund exceeds allowed limit.',
    detail: 'Requested 1200 USD violates deterministic rule refund_limit_200.',
    code: 'BLOCKED',
    icon: Ban,
  },
  {
    id: 'approval',
    label: 'Human approval required.',
    detail: 'Risk-tier escalation routed payload to authorized finance reviewer queue.',
    code: 'ESCALATE',
    icon: UserCheck,
  },
  {
    id: 'paused',
    label: 'Execution paused.',
    detail: 'Downstream payment API write held safely with idempotency lock active.',
    code: 'HELD',
    icon: PauseCircle,
  },
];

const JSON_LINES: Array<{
  num: string;
  content: React.ReactNode;
  highlight?: 'redacted' | 'blocked' | 'paused';
}> = [
  { num: '01', content: <span className="text-zinc-400">{'{'}</span> },
  {
    num: '02',
    content: (
      <>
        <span className="text-zinc-300">  &quot;event&quot;</span>
        <span className="text-zinc-500">: </span>
        <span className="text-white">&quot;refund.requested&quot;</span>
        <span className="text-zinc-500">,</span>
      </>
    ),
  },
  {
    num: '03',
    content: (
      <>
        <span className="text-zinc-300">  &quot;agent&quot;</span>
        <span className="text-zinc-500">: </span>
        <span className="text-white">&quot;finance-agent-07&quot;</span>
        <span className="text-zinc-500">,</span>
      </>
    ),
  },
  {
    num: '04',
    content: (
      <>
        <span className="text-zinc-300">  &quot;amount&quot;</span>
        <span className="text-zinc-500">: </span>
        <span className="font-medium text-zinc-100">1200</span>
        <span className="text-zinc-500">,</span>
      </>
    ),
  },
  {
    num: '05',
    content: (
      <>
        <span className="text-zinc-300">  &quot;currency&quot;</span>
        <span className="text-zinc-500">: </span>
        <span className="text-white">&quot;USD&quot;</span>
        <span className="text-zinc-500">,</span>
      </>
    ),
  },
  {
    num: '06',
    highlight: 'redacted',
    content: (
      <>
        <span className="text-zinc-300">  &quot;customer_ssn&quot;</span>
        <span className="text-zinc-500">: </span>
        <span className="rounded bg-white/10 px-1.5 py-0.5 text-zinc-100">
          &quot;[REDACTED]&quot;
        </span>
        <span className="text-zinc-500">,</span>
      </>
    ),
  },
  {
    num: '07',
    content: (
      <>
        <span className="text-zinc-300">  &quot;policy_check&quot;</span>
        <span className="text-zinc-500">: {'{'}</span>
      </>
    ),
  },
  {
    num: '08',
    content: (
      <>
        <span className="text-zinc-300">    &quot;rule&quot;</span>
        <span className="text-zinc-500">: </span>
        <span className="text-white">&quot;refund_limit_200&quot;</span>
        <span className="text-zinc-500">,</span>
      </>
    ),
  },
  {
    num: '09',
    highlight: 'blocked',
    content: (
      <>
        <span className="text-zinc-300">    &quot;result&quot;</span>
        <span className="text-zinc-500">: </span>
        <span className="rounded border border-white/25 bg-white/15 px-1.5 py-0.5 font-medium text-white">
          &quot;BLOCKED&quot;
        </span>
      </>
    ),
  },
  { num: '10', content: <span className="text-zinc-500">  {'},'}</span> },
  {
    num: '11',
    content: (
      <>
        <span className="text-zinc-300">  &quot;approval_required&quot;</span>
        <span className="text-zinc-500">: </span>
        <span className="font-medium text-white">true</span>
        <span className="text-zinc-500">,</span>
      </>
    ),
  },
  {
    num: '12',
    highlight: 'paused',
    content: (
      <>
        <span className="text-zinc-300">  &quot;status&quot;</span>
        <span className="text-zinc-500">: </span>
        <span className="rounded border border-white/20 bg-white/10 px-1.5 py-0.5 text-zinc-100">
          &quot;PAUSED_FOR_HUMAN_APPROVAL&quot;
        </span>
      </>
    ),
  },
  { num: '13', content: <span className="text-zinc-400">{'}'}</span> },
];

export const InterceptedRequestInspector: React.FC = () => {
  return (
    <div className="border border-black/20 bg-white transition-colors duration-150 dark:border-white/20 dark:bg-[#111114]">
      {/* Inspector Window Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/15 bg-surface-subtle px-4 py-3 dark:border-white/15 dark:bg-[#17171B]">
        <div className="flex items-center gap-2.5">
          <span
            className="inline-block h-2 w-2 rounded-full bg-ink dark:bg-zinc-100"
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink dark:text-zinc-100">
            AIRLOCK INSPECTOR · INTERCEPTED PAYLOAD
          </span>
        </div>
        <span className="border border-black/20 bg-white px-2 py-0.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-ink dark:border-white/20 dark:bg-[#111114] dark:text-zinc-100">
          STATUS: PAUSED
        </span>
      </div>

      {/* Monospace JSON Code Editor Surface */}
      <div className="overflow-x-auto bg-[#111114] px-4 py-5 font-mono text-[12.5px] leading-[1.65] dark:bg-[#09090B] sm:px-5 sm:text-[13px]">
        <div className="min-w-[360px]" role="region" aria-label="Intercepted JSON payload">
          {JSON_LINES.map((line) => (
            <div
              key={line.num}
              className={`flex items-baseline gap-4 px-2 py-0.5 ${
                line.highlight
                  ? 'border-l-2 border-white/70 bg-white/[0.04]'
                  : 'border-l-2 border-transparent'
              }`}
            >
              <span className="w-5 shrink-0 select-none text-right text-[11px] text-zinc-500">
                {line.num}
              </span>
              <pre className="whitespace-pre font-mono">{line.content}</pre>
            </div>
          ))}
        </div>
      </div>

      {/* Execution Evaluation Checklist */}
      <div className="border-t border-black/15 bg-surface-subtle dark:border-white/15 dark:bg-[#17171B]">
        <div className="flex items-center justify-between border-b border-black/10 px-4 py-2.5 dark:border-white/10 sm:px-5">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink-muted dark:text-zinc-400">
            RUNTIME EVALUATION TRACE
          </span>
          <span className="font-mono text-[11px] text-ink-muted dark:text-zinc-400">
            5 CHECKS
          </span>
        </div>
        <ul className="divide-y divide-black/10 dark:divide-white/10">
          {FINDINGS.map((finding) => {
            const Icon = finding.icon;
            return (
              <li
                key={finding.id}
                className="flex items-start justify-between gap-4 bg-white px-4 py-3 dark:bg-[#111114] sm:px-5"
              >
                <div className="flex items-start gap-3">
                  <Icon
                    className="mt-0.5 h-4 w-4 shrink-0 text-ink dark:text-zinc-100"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[13.5px] font-semibold text-ink dark:text-zinc-100">
                      {finding.label}
                    </p>
                    <p className="mt-0.5 text-[12.5px] leading-snug text-ink-muted dark:text-zinc-400">
                      {finding.detail}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 border border-black/15 bg-surface-subtle px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.08em] text-ink dark:border-white/15 dark:bg-[#17171B] dark:text-zinc-200">
                  {finding.code}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};
