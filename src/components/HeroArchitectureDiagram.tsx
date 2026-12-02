import React from 'react';

export const HeroArchitectureDiagram: React.FC = () => {
  return (
    <div className="w-full border border-black/15 bg-white transition-colors duration-150 dark:border-white/15 dark:bg-[#111114]">
      {/* Technical Specification Header */}
      <div className="flex items-center justify-between border-b border-black/10 bg-surface-subtle px-4 py-2.5 dark:border-white/10 dark:bg-[#17171B] sm:px-5">
        <div className="flex items-center gap-2.5">
          <span
            className="h-2 w-2 rounded-full bg-ink dark:bg-zinc-100"
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink dark:text-zinc-100">
            FIG 01 · EXECUTION CONTROL TOPOLOGY
          </span>
        </div>
        <span className="font-mono text-[11px] text-ink-muted dark:text-zinc-400">
          AIRLOCK v1.1
        </span>
      </div>

      {/* Crisp Technical Blueprint SVG */}
      <div className="bg-white p-4 dark:bg-[#111114] sm:p-6">
        <svg
          viewBox="0 0 920 330"
          className="h-auto w-full"
          role="img"
          aria-label="BergAegis Airlock 1.1 technical architecture diagram showing AI Agent routed through the BergAegis Airlock 1.1 Gateway to ERP, Payment, and Database APIs, with branches to the Human Approval Queue and Immutable Audit Log."
        >
          <defs>
            {/* Architectural grid pattern */}
            <pattern
              id="blueprint-grid"
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="var(--diag-grid)"
                strokeWidth="0.6"
              />
            </pattern>
            {/* Arrowhead marker */}
            <marker
              id="arrow-solid"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diag-ink)" />
            </marker>
            <marker
              id="arrow-muted"
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diag-muted)" />
            </marker>
          </defs>

          {/* Subtle blueprint background */}
          <rect x="0" y="0" width="920" height="330" fill="url(#blueprint-grid)" />

          {/* Primary Horizontal Path: AI Agent -> Airlock Gateway -> Business APIs */}
          <line
            x1="212"
            y1="94"
            x2="313"
            y2="94"
            stroke="var(--diag-ink)"
            strokeWidth="1.4"
            markerEnd="url(#arrow-solid)"
          />
          <text
            x="263"
            y="82"
            textAnchor="middle"
            fill="var(--diag-muted)"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9.5"
            letterSpacing="0.06em"
          >
            INTENT / MCP
          </text>

          <line
            x1="602"
            y1="94"
            x2="703"
            y2="94"
            stroke="var(--diag-ink)"
            strokeWidth="1.4"
            markerEnd="url(#arrow-solid)"
          />
          <text
            x="653"
            y="82"
            textAnchor="middle"
            fill="var(--diag-muted)"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9.5"
            letterSpacing="0.06em"
          >
            VERIFIED EXEC
          </text>

          {/* Branch 1: Gateway -> Human Approval Queue (Left-Bottom, top-center entry) */}
          <path
            d="M 400 154 L 400 190 L 250 190 L 250 221"
            fill="none"
            stroke="var(--diag-muted)"
            strokeWidth="1.25"
            strokeDasharray="4 3"
            markerEnd="url(#arrow-muted)"
          />
          <circle cx="400" cy="154" r="2.8" fill="var(--diag-ink)" />
          <text
            x="325"
            y="180"
            textAnchor="middle"
            fill="var(--diag-muted)"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9.5"
            letterSpacing="0.04em"
          >
            HIGH-RISK MUTATION
          </text>

          {/* Branch 2: Gateway -> Immutable Audit Log (Right-Bottom, top-center entry) */}
          <path
            d="M 520 154 L 520 190 L 670 190 L 670 221"
            fill="none"
            stroke="var(--diag-ink)"
            strokeWidth="1.25"
            markerEnd="url(#arrow-solid)"
          />
          <circle cx="520" cy="154" r="2.8" fill="var(--diag-ink)" />
          <text
            x="595"
            y="180"
            textAnchor="middle"
            fill="var(--diag-muted)"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9.5"
            letterSpacing="0.04em"
          >
            SIGNED TRACE
          </text>

          {/* NODE 1: AI Agent */}
          <g>
            <rect
              x="24"
              y="42"
              width="188"
              height="104"
              rx="3"
              fill="var(--diag-node-bg)"
              stroke="var(--diag-ink)"
              strokeWidth="1.25"
            />
            <rect
              x="24"
              y="42"
              width="188"
              height="24"
              fill="var(--diag-node-header)"
              stroke="var(--diag-ink)"
              strokeWidth="1.25"
            />
            <text
              x="38"
              y="58"
              fill="var(--diag-muted)"
              fontFamily="JetBrains Mono, monospace"
              fontSize="9.5"
              letterSpacing="0.08em"
            >
              01 · UPSTREAM
            </text>
            <text
              x="38"
              y="93"
              fill="var(--diag-ink)"
              fontFamily="Inter, sans-serif"
              fontSize="14.5"
              fontWeight="600"
            >
              AI Agent
            </text>
            <text
              x="38"
              y="114"
              fill="var(--diag-muted)"
              fontFamily="Inter, sans-serif"
              fontSize="11.5"
            >
              LLM / Tool Planner
            </text>
            <text
              x="38"
              y="133"
              fill="var(--diag-subtle)"
              fontFamily="JetBrains Mono, monospace"
              fontSize="9.5"
            >
              PROBABILISTIC
            </text>
          </g>

          {/* NODE 2: BergAegis Airlock 1.1 Gateway */}
          <g>
            <rect
              x="318"
              y="34"
              width="284"
              height="120"
              rx="3"
              fill="var(--diag-gateway-bg)"
              stroke="var(--diag-gateway-bg)"
              strokeWidth="1.5"
            />
            <line
              x1="318"
              y1="62"
              x2="602"
              y2="62"
              stroke="var(--diag-gateway-divider)"
              strokeWidth="1"
            />
            <text
              x="334"
              y="52"
              fill="var(--diag-gateway-muted)"
              fontFamily="JetBrains Mono, monospace"
              fontSize="9.5"
              letterSpacing="0.08em"
            >
              02 · CONTROL PLANE
            </text>
            <text
              x="586"
              y="52"
              textAnchor="end"
              fill="var(--diag-gateway-subtle)"
              fontFamily="JetBrains Mono, monospace"
              fontSize="9"
            >
              DETERMINISTIC
            </text>
            <text
              x="334"
              y="91"
              fill="var(--diag-gateway-ink)"
              fontFamily="Inter, sans-serif"
              fontSize="15"
              fontWeight="600"
            >
              BergAegis Airlock 1.1 Gateway
            </text>
            <text
              x="334"
              y="114"
              fill="var(--diag-gateway-muted)"
              fontFamily="JetBrains Mono, monospace"
              fontSize="10"
            >
              RBAC · PII Redaction · Schema
            </text>
            <text
              x="334"
              y="133"
              fill="var(--diag-gateway-subtle)"
              fontFamily="JetBrains Mono, monospace"
              fontSize="10"
            >
              Policy Rules · Idempotency Keys
            </text>
          </g>

          {/* NODE 3: ERP / Payment / Database APIs */}
          <g>
            <rect
              x="708"
              y="42"
              width="188"
              height="104"
              rx="3"
              fill="var(--diag-node-bg)"
              stroke="var(--diag-ink)"
              strokeWidth="1.25"
            />
            <rect
              x="708"
              y="42"
              width="188"
              height="24"
              fill="var(--diag-node-header)"
              stroke="var(--diag-ink)"
              strokeWidth="1.25"
            />
            <text
              x="722"
              y="58"
              fill="var(--diag-muted)"
              fontFamily="JetBrains Mono, monospace"
              fontSize="9.5"
              letterSpacing="0.08em"
            >
              03 · DOWNSTREAM
            </text>
            <text
              x="722"
              y="91"
              fill="var(--diag-ink)"
              fontFamily="Inter, sans-serif"
              fontSize="14"
              fontWeight="600"
            >
              ERP / Payment /
            </text>
            <text
              x="722"
              y="110"
              fill="var(--diag-ink)"
              fontFamily="Inter, sans-serif"
              fontSize="14"
              fontWeight="600"
            >
              Database APIs
            </text>
            <text
              x="722"
              y="133"
              fill="var(--diag-subtle)"
              fontFamily="JetBrains Mono, monospace"
              fontSize="9.5"
            >
              PRODUCTION SYSTEMS
            </text>
          </g>

          {/* BRANCH NODE A: Human Approval Queue */}
          <g>
            <rect
              x="104"
              y="226"
              width="292"
              height="76"
              rx="3"
              fill="var(--diag-branch-bg)"
              stroke="var(--diag-ink)"
              strokeWidth="1.15"
            />
            <text
              x="122"
              y="248"
              fill="var(--diag-muted)"
              fontFamily="JetBrains Mono, monospace"
              fontSize="9.5"
              letterSpacing="0.08em"
            >
              BRANCH · ESCALATION
            </text>
            <text
              x="122"
              y="269"
              fill="var(--diag-ink)"
              fontFamily="Inter, sans-serif"
              fontSize="13.5"
              fontWeight="600"
            >
              Human Approval Queue
            </text>
            <text
              x="122"
              y="287"
              fill="var(--diag-muted)"
              fontFamily="Inter, sans-serif"
              fontSize="11"
            >
              Pauses mutations until operator sign-off
            </text>
          </g>

          {/* BRANCH NODE B: Immutable Audit Log */}
          <g>
            <rect
              x="524"
              y="226"
              width="292"
              height="76"
              rx="3"
              fill="var(--diag-branch-bg)"
              stroke="var(--diag-ink)"
              strokeWidth="1.15"
            />
            <text
              x="542"
              y="248"
              fill="var(--diag-muted)"
              fontFamily="JetBrains Mono, monospace"
              fontSize="9.5"
              letterSpacing="0.08em"
            >
              BRANCH · VERIFICATION
            </text>
            <text
              x="542"
              y="269"
              fill="var(--diag-ink)"
              fontFamily="Inter, sans-serif"
              fontSize="13.5"
              fontWeight="600"
            >
              Immutable Audit Log
            </text>
            <text
              x="542"
              y="287"
              fill="var(--diag-muted)"
              fontFamily="Inter, sans-serif"
              fontSize="11"
            >
              Tamper-evident ledger of rules &amp; decisions
            </text>
          </g>
        </svg>
      </div>

      {/* Footer Caption Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/10 bg-surface-subtle px-4 py-2.5 text-[12px] text-ink-muted dark:border-white/10 dark:bg-[#17171B] dark:text-zinc-400 sm:px-5">
        <span>All agent tool calls terminate at the gateway prior to external mutation.</span>
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink dark:text-zinc-100">
          ZERO DIRECT API ACCESS
        </span>
      </div>
    </div>
  );
};
