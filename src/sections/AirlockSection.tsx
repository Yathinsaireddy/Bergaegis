import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '../components/Container';
import { Button } from '../components/Button';
import { InterceptedRequestInspector } from '../components/InterceptedRequestInspector';

interface Capability {
  number: string;
  title: string;
  description: string;
}

const CAPABILITIES: Capability[] = [
  {
    number: '01',
    title: 'Runtime Tool & MCP Gateway',
    description:
      'Task-scoped least-privilege permissions, rate and spend caps, and automatic PII redaction before data leaves your environment.',
  },
  {
    number: '02',
    title: 'Deterministic Guardrail Engine',
    description:
      'Strict JSON schema validation and hard business-rule checks before database or ledger writes.',
  },
  {
    number: '03',
    title: 'Durable State & Idempotency',
    description:
      'Wraps external writes in idempotency keys so API timeouts and retries never create duplicate transactions.',
  },
  {
    number: '04',
    title: 'Risk-Tiered Human Approvals',
    description:
      'Automatically approves safe reads and pauses high-impact mutations for human approval.',
  },
  {
    number: '05',
    title: 'Immutable Audit Trail',
    description:
      'Tamper-evident logs connecting prompts, policy checks, execution events, and human decisions.',
  },
];

export const AirlockSection: React.FC = () => {
  return (
    <section
      id="airlock-1-1"
      aria-labelledby="airlock-heading"
      className="scroll-mt-20 py-10 sm:py-14 lg:py-16"
    >
      <Container>
        <div className="border border-black/15 bg-white p-6 transition-colors duration-150 dark:border-white/15 dark:bg-[#111114] sm:p-10 lg:p-14">
          {/* Header Block */}
          <div className="flex flex-col justify-between gap-6 border-b border-black/15 pb-8 dark:border-white/15 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="tech-kicker text-ink-muted dark:text-zinc-400">
                UPCOMING RELEASE · AIRLOCK 1.1
              </p>
              <h2
                id="airlock-heading"
                className="editorial-serif mt-3 text-[34px] font-normal leading-[1.1] text-ink dark:text-zinc-100 sm:text-[46px]"
              >
                Governance at the point of execution.
              </h2>
              <p className="mt-4 text-[16px] leading-[1.65] text-ink-secondary dark:text-zinc-300 sm:text-[17px]">
                Airlock 1.1 is our first runtime governance gateway, designed to make
                autonomous agents safe for real production workflows.
              </p>
            </div>
            <div className="shrink-0">
              <Button variant="secondary" size="md" to="/airlock">
                <span>Airlock 1.1 Console</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          {/* Two-Column Core Layout */}
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Technical Capabilities */}
            <div className="lg:col-span-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted dark:text-zinc-400">
                  TECHNICAL CAPABILITIES
                </h3>
                <span className="font-mono text-[11px] text-ink-muted dark:text-zinc-400">
                  5 MODULES
                </span>
              </div>

              <div className="divide-y divide-black/10 border-y border-black/15 dark:divide-white/10 dark:border-white/15">
                {CAPABILITIES.map((cap) => (
                  <div
                    key={cap.number}
                    className="py-5 transition-colors duration-150 first:pt-5 last:pb-5"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[12px] font-medium text-ink-muted dark:text-zinc-400">
                        {cap.number}
                      </span>
                      <h4 className="text-[16px] font-semibold tracking-[-0.01em] text-ink dark:text-zinc-100">
                        {cap.number} — {cap.title}
                      </h4>
                    </div>
                    <p className="mt-2 pl-7 text-[14.5px] leading-[1.65] text-ink-secondary dark:text-zinc-300">
                      {cap.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Intercepted Request Inspector */}
            <div className="lg:col-span-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted dark:text-zinc-400">
                  INTERCEPTED REQUEST INSPECTOR
                </h3>
                <span className="font-mono text-[11px] text-ink-muted dark:text-zinc-400">
                  SAMPLE TRACE
                </span>
              </div>
              <InterceptedRequestInspector />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
