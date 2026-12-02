import React from 'react';
import { Container } from '../components/Container';

interface FailureMode {
  number: string;
  title: string;
  description: string;
}

const FAILURE_MODES: FailureMode[] = [
  {
    number: '01',
    title: 'Silent Errors',
    description:
      'Plausible-looking AI outputs propagate through financial and operational workflows before anyone catches them.',
  },
  {
    number: '02',
    title: 'Unsafe Autonomy',
    description:
      'Agents with direct API access can issue duplicate refunds, leak PII, or generate unexpected costs during network retries.',
  },
  {
    number: '03',
    title: 'Missing Accountability',
    description:
      'When autonomous workflows fail, teams need an audit trail showing what the model saw, which rules executed, and who approved the action.',
  },
];

export const ProblemSection: React.FC = () => {
  return (
    <section
      id="problem"
      aria-labelledby="problem-heading"
      className="py-10 sm:py-14 lg:py-16"
    >
      <Container>
        <div className="border border-black/15 bg-white transition-colors duration-150 dark:border-white/15 dark:bg-[#111114]">
          <div className="border-b border-black/15 px-6 py-8 dark:border-white/15 sm:px-10 sm:py-10">
            <p className="tech-kicker text-ink-muted dark:text-zinc-400">
              OPERATIONAL EXPOSURE
            </p>
            <h2
              id="problem-heading"
              className="editorial-serif mt-3 text-[32px] font-normal leading-[1.12] text-ink dark:text-zinc-100 sm:text-[42px]"
            >
              Why Production AI Fails
            </h2>
          </div>

          <div className="grid grid-cols-1 divide-y divide-black/15 dark:divide-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
            {FAILURE_MODES.map((item) => (
              <article
                key={item.number}
                className="flex flex-col justify-between p-6 transition-colors duration-150 hover:bg-surface-subtle dark:hover:bg-[#17171B] sm:p-8 lg:p-10"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-black/10 pb-4 dark:border-white/10">
                    <span className="font-mono text-[12px] font-medium tracking-[0.08em] text-ink-muted dark:text-zinc-400">
                      {item.number} —
                    </span>
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-ink/30 dark:bg-zinc-500"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-5 text-[18px] font-semibold tracking-[-0.015em] text-ink dark:text-zinc-100">
                    {item.number} — {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-ink-secondary dark:text-zinc-300">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
