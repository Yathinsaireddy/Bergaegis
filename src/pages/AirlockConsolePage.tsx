import React, { useEffect } from 'react';
import { ArrowLeft, Shield, FileCheck2, UserCheck, ScrollText } from 'lucide-react';
import { Container } from '../components/Container';
import { Button } from '../components/Button';

interface ConsoleModuleSpec {
  id: string;
  code: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CONSOLE_MODULES: ConsoleModuleSpec[] = [
  {
    id: 'gateway',
    code: 'MOD 01',
    title: 'Interactive Gateway',
    description:
      'Live inspection of inbound MCP and tool calls, scoped agent tokens, and active PII redaction rules.',
    icon: Shield,
  },
  {
    id: 'policy',
    code: 'MOD 02',
    title: 'Policy Management',
    description:
      'Versioned JSON schema constraints, deterministic spend thresholds, and environment-bound rule sets.',
    icon: FileCheck2,
  },
  {
    id: 'approvals',
    code: 'MOD 03',
    title: 'Approval Queue',
    description:
      'Operator triage queue for paused high-stakes mutations with full execution context and diff review.',
    icon: UserCheck,
  },
  {
    id: 'audit',
    code: 'MOD 04',
    title: 'Audit Interface',
    description:
      'Immutable chronological trace linking prompts, deterministic rule verdicts, and human sign-offs.',
    icon: ScrollText,
  },
];

export const AirlockConsolePage: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <main className="py-14 sm:py-20 lg:py-24">
      <Container>
        <div className="border border-black/15 bg-white p-6 transition-colors duration-150 dark:border-white/15 dark:bg-[#111114] sm:p-10 lg:p-14">
          {/* Status Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/15 pb-6 dark:border-white/15">
            <span className="tech-kicker text-ink-muted dark:text-zinc-400">
              AIRLOCK 1.1
            </span>
            <span className="border border-black/20 bg-surface-subtle px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink dark:border-white/20 dark:bg-[#17171B] dark:text-zinc-100">
              STATUS · COMING SOON
            </span>
          </div>

          {/* Primary Title & Description */}
          <div className="mt-8 max-w-2xl">
            <h1 className="editorial-serif text-[40px] font-normal leading-[1.08] text-ink dark:text-zinc-100 sm:text-[54px]">
              Governance Console
            </h1>
            <p className="mt-2 font-mono text-[14px] uppercase tracking-[0.12em] text-ink-muted dark:text-zinc-400">
              Coming Soon
            </p>
            <p className="mt-6 text-[17px] leading-[1.7] text-ink-secondary dark:text-zinc-300">
              The Airlock runtime governance console is under development. The
              interactive gateway, policy management, approval queue, and audit
              interface will be available here.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button variant="primary" size="lg" to="/">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Return to Homepage</span>
              </Button>
              <Button variant="secondary" size="lg" to="/#airlock-1-1">
                <span>Back to Airlock 1.1 Overview</span>
              </Button>
            </div>
          </div>

          {/* Modular Dashboard Slot Architecture */}
          <section
            aria-labelledby="console-modules-heading"
            className="mt-12 border-t border-black/15 pt-10 dark:border-white/15"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <h2
                id="console-modules-heading"
                className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted dark:text-zinc-400"
              >
                PLANNED CONSOLE SURFACES · ROUTE /AIRLOCK
              </h2>
              <span className="font-mono text-[11px] text-ink-muted dark:text-zinc-400">
                4 CORE WORKSPACES
              </span>
            </div>

            <div className="grid grid-cols-1 gap-px border border-black/15 bg-black/15 dark:border-white/15 dark:bg-white/15 md:grid-cols-2">
              {CONSOLE_MODULES.map((mod) => {
                const Icon = mod.icon;
                return (
                  <div
                    key={mod.id}
                    className="bg-surface-subtle p-6 dark:bg-[#17171B] sm:p-7"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted dark:text-zinc-400">
                        {mod.code}
                      </span>
                      <Icon
                        className="h-4 w-4 text-ink-secondary dark:text-zinc-300"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-4 text-[17px] font-semibold text-ink dark:text-zinc-100">
                      {mod.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.6] text-ink-secondary dark:text-zinc-300">
                      {mod.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </Container>
    </main>
  );
};
