import React from 'react';
import { ArrowDownRight, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Container } from '../components/Container';
import { Button } from '../components/Button';
import { HeroArchitectureDiagram } from '../components/HeroArchitectureDiagram';

export const HeroSection: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="pt-12 pb-12 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20"
    >
      <Container>
        <div className="border border-black/15 bg-white p-6 transition-colors duration-150 dark:border-white/15 dark:bg-[#111114] sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
            {/* Left Slot: Core BergAegis Narrative & Approach */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="tech-kicker text-ink-muted dark:text-zinc-400">
                  BERGAEGIS · AI PROTECTION &amp; CONTROL LAYER
                </p>
                <h1
                  id="hero-heading"
                  className="editorial-serif mt-5 text-[40px] font-normal leading-[1.06] text-ink dark:text-zinc-100 sm:text-[54px] lg:text-[62px]"
                >
                  The protective control layer for production AI.
                </h1>
                <p className="mt-6 max-w-xl text-[17px] leading-[1.65] text-ink-secondary dark:text-zinc-300 sm:text-[18px]">
                  BergAegis sits between AI agents and your critical systems as a
                  deterministic protection layer—enforcing least-privilege permissions,
                  blocking silent failures, and keeping humans in control of high-stakes
                  execution.
                </p>
              </div>

              <div className="mt-8 pt-2">
                <Button
                  variant="secondary"
                  size="lg"
                  href="#approach"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('approach');
                  }}
                >
                  <span>Read Our Approach</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>

            {/* Right Slot: Dedicated Upcoming Release Module (Airlock 1.1) */}
            <aside
              aria-labelledby="hero-airlock-slot-heading"
              className="flex flex-col justify-between border border-black/20 bg-surface-subtle transition-colors duration-150 dark:border-white/20 dark:bg-[#17171B] lg:col-span-5"
            >
              <div>
                <div className="flex items-center justify-between border-b border-black/15 bg-white px-5 py-3 dark:border-white/15 dark:bg-[#111114]">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full bg-ink dark:bg-zinc-100"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink dark:text-zinc-100">
                      UPCOMING RELEASE
                    </span>
                  </div>
                  <span className="border border-black/20 bg-surface-subtle px-2 py-0.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-ink dark:border-white/20 dark:bg-[#1E1E24] dark:text-zinc-100">
                    AIRLOCK 1.1
                  </span>
                </div>

                <div className="p-5 sm:p-6">
                  <h2
                    id="hero-airlock-slot-heading"
                    className="editorial-serif text-[28px] font-normal leading-[1.15] text-ink dark:text-zinc-100 sm:text-[32px]"
                  >
                    Airlock 1.1
                  </h2>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-ink-secondary dark:text-zinc-300">
                    Our upcoming runtime governance gateway—intercepting agent tool
                    calls, enforcing deterministic guardrails, and pausing high-impact
                    mutations for human approval.
                  </p>

                  <dl className="mt-5 divide-y divide-black/10 border-y border-black/15 text-[12.5px] dark:divide-white/10 dark:border-white/15">
                    <div className="flex items-center justify-between gap-3 py-2.5">
                      <dt className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-muted dark:text-zinc-400">
                        MODE
                      </dt>
                      <dd className="font-medium text-ink dark:text-zinc-100">
                        Runtime Governance Gateway
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3 py-2.5">
                      <dt className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-muted dark:text-zinc-400">
                        CONTROLS
                      </dt>
                      <dd className="font-mono text-[11.5px] text-ink-secondary dark:text-zinc-300">
                        MCP RBAC · Schema · Audit
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3 py-2.5">
                      <dt className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-muted dark:text-zinc-400">
                        STATUS
                      </dt>
                      <dd className="font-mono text-[11.5px] font-medium text-ink dark:text-zinc-100">
                        UPCOMING · PRE-RELEASE
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 px-5 pb-5 sm:px-6 sm:pb-6">
                <Button
                  variant="primary"
                  size="md"
                  href="#airlock-1-1"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('airlock-1-1');
                  }}
                >
                  <span>Explore Airlock 1.1</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button variant="secondary" size="md" to="/airlock">
                  <span>Console</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </aside>
          </div>

          <div className="mt-10 border-t border-black/10 pt-8 dark:border-white/10 sm:mt-12 sm:pt-10">
            <HeroArchitectureDiagram />
          </div>
        </div>
      </Container>
    </section>
  );
};
