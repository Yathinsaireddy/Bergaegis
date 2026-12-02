import React from 'react';
import { Container } from '../components/Container';

export const CompanySection: React.FC = () => {
  return (
    <section
      id="company"
      aria-labelledby="company-heading"
      className="scroll-mt-20 py-12 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="border border-black/15 bg-white p-6 transition-colors duration-150 dark:border-white/15 dark:bg-[#111114] sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="tech-kicker text-ink-muted dark:text-zinc-400">COMPANY</p>
              <h2
                id="company-heading"
                className="editorial-serif mt-3 text-[34px] font-normal leading-[1.1] text-ink dark:text-zinc-100 sm:text-[44px]"
              >
                Built for systems where reliability matters.
              </h2>
            </div>

            <div className="space-y-5 lg:col-span-6">
              <p className="text-[16px] leading-[1.7] text-ink-secondary dark:text-zinc-300 sm:text-[17px]">
                BergAegis is an enterprise infrastructure company focused on
                deterministic AI governance, controlled execution, and operational
                accountability.
              </p>
              <p className="text-[16px] leading-[1.7] text-ink-secondary dark:text-zinc-300 sm:text-[17px]">
                We build foundational runtime boundaries for organizations deploying
                autonomous systems against real financial ledgers, customer records, and
                regulated production APIs—ensuring every model-initiated action remains
                verifiable, bounded, and auditable.
              </p>

              <div className="grid grid-cols-1 gap-4 border-t border-black/15 pt-5 dark:border-white/15 sm:grid-cols-3">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted dark:text-zinc-400">
                    FOCUS
                  </p>
                  <p className="mt-1 text-[14px] font-medium text-ink dark:text-zinc-100">
                    Deterministic Governance
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted dark:text-zinc-400">
                    BOUNDARY
                  </p>
                  <p className="mt-1 text-[14px] font-medium text-ink dark:text-zinc-100">
                    Controlled Execution
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted dark:text-zinc-400">
                    STANDARD
                  </p>
                  <p className="mt-1 text-[14px] font-medium text-ink dark:text-zinc-100">
                    Operational Accountability
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
