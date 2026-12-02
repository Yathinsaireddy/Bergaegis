import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { Container } from './Container';

export const Footer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionNav = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    event.preventDefault();
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="border-t border-black/15 bg-white text-ink">
      <Container className="py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center"
              aria-label="Berg Aegis.ai Home"
            >
              <BrandLogo size="footer" />
            </Link>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-ink-secondary">
              Deterministic infrastructure for production AI.
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              RUNTIME GOVERNANCE · AIRLOCK 1.1
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <a
                  href="/#approach"
                  onClick={(e) => handleSectionNav(e, 'approach')}
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  Approach
                </a>
              </li>
              <li>
                <a
                  href="/#airlock-1-1"
                  onClick={(e) => handleSectionNav(e, 'airlock-1-1')}
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  Airlock 1.1
                </a>
              </li>
              <li>
                <a
                  href="/#architecture"
                  onClick={(e) => handleSectionNav(e, 'architecture')}
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  Architecture
                </a>
              </li>
            </ul>
          </div>

          {/* Company & Console Column */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
              Organization & Console
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <a
                  href="/#company"
                  onClick={(e) => handleSectionNav(e, 'company')}
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  Company
                </a>
              </li>
              <li>
                <a
                  href="/#early-access"
                  onClick={(e) => handleSectionNav(e, 'early-access')}
                  className="text-ink-secondary transition-colors hover:text-ink"
                >
                  Request Early Access
                </a>
              </li>
              <li>
                <Link
                  to="/airlock"
                  className="inline-flex items-center gap-1.5 font-medium text-ink transition-colors hover:text-ink-muted"
                >
                  <span>Airlock 1.1 Console (Coming Soon)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-black/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-[13px] text-ink-muted">© 2026 BergAegis. All rights reserved.</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
            CONTROL BEFORE EXECUTION
          </p>
        </div>
      </Container>
    </footer>
  );
};
