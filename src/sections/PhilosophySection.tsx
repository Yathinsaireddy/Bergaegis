import React from 'react';
import { Container } from '../components/Container';

export const PhilosophySection: React.FC = () => {
  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="scroll-mt-20 py-10 sm:py-14 lg:py-16"
    >
      <Container>
        <div className="border border-black/15 bg-surface-subtle p-6 transition-colors duration-150 dark:border-white/15 dark:bg-[#17171B] sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Heading + Primary Thesis */}
            <div className="lg:col-span-6">
              <p className="tech-kicker text-ink-muted dark:text-zinc-400">
                COMPANY PHILOSOPHY
              </p>
              <h2
                id="approach-heading"
                className="mt-3 text-[15px] font-semibold uppercase tracking-[0.06em] text-ink-secondary dark:text-zinc-300"
              >
                What BergAegis Does
              </h2>
              <p className="editorial-serif mt-5 text-[34px] font-normal leading-[1.1] text-ink dark:text-zinc-100 sm:text-[46px]">
                AI interprets. Deterministic software executes.
              </p>
            </div>

            {/* Right Column: Engineering Rationale */}
            <div className="flex flex-col justify-center space-y-5 border-t border-black/15 pt-8 dark:border-white/15 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <p className="text-[16px] leading-[1.7] text-ink-secondary dark:text-zinc-300 sm:text-[17px]">
                BergAegis operates directly between probabilistic AI models and your
                critical business systems—ERPs, payment processors, customer databases,
                and internal APIs. Models remain free to reason over unstructured context
                and propose actions, while every external call is terminated, validated,
                and governed by deterministic software before execution.
              </p>
              <p className="text-[16px] leading-[1.7] text-ink-secondary dark:text-zinc-300 sm:text-[17px]">
                Companies should never have to choose between operational speed and
                safety. By separating cognitive interpretation from deterministic
                enforcement, teams can deploy autonomous workflows with verifiable
                boundaries, predictable state transitions, and complete institutional
                control.
              </p>

              <div className="grid grid-cols-2 gap-4 border-t border-black/15 pt-5 dark:border-white/15">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted dark:text-zinc-400">
                    MODEL LAYER
                  </p>
                  <p className="mt-1 text-[14px] font-medium text-ink dark:text-zinc-100">
                    Probabilistic reasoning &amp; intent generation
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted dark:text-zinc-400">
                    BERGAEGIS LAYER
                  </p>
                  <p className="mt-1 text-[14px] font-medium text-ink dark:text-zinc-100">
                    Deterministic validation &amp; gated execution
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
