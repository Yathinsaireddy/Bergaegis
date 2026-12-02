import React from 'react';
import { Container } from '../components/Container';
import { ArchitectureFlowDiagram } from '../components/ArchitectureFlowDiagram';

export const ArchitectureSection: React.FC = () => {
  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="scroll-mt-20 py-10 sm:py-14 lg:py-16"
    >
      <Container>
        <div className="border border-black/15 bg-surface-subtle p-6 transition-colors duration-150 dark:border-white/15 dark:bg-[#17171B] sm:p-10 lg:p-14">
          <div className="mb-8 max-w-2xl">
            <p className="tech-kicker text-ink-muted dark:text-zinc-400">
              SYSTEM ARCHITECTURE
            </p>
            <h2
              id="architecture-heading"
              className="editorial-serif mt-3 text-[34px] font-normal leading-[1.1] text-ink dark:text-zinc-100 sm:text-[46px]"
            >
              Control before execution.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-ink-secondary dark:text-zinc-300 sm:text-[17px]">
              Every outbound model action traverses a single deterministic control plane
              before touching downstream enterprise APIs.
            </p>
          </div>

          <ArchitectureFlowDiagram />
        </div>
      </Container>
    </section>
  );
};
