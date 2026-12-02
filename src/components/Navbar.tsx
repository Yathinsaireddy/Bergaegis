import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { Container } from './Container';
import { Button } from './Button';
import { useTheme } from '../context/ThemeContext';

interface NavItem {
  label: string;
  sectionId: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Approach', sectionId: 'approach' },
  { label: 'Airlock 1.1', sectionId: 'airlock-1-1' },
  { label: 'Architecture', sectionId: 'architecture' },
  { label: 'Company', sectionId: 'company' },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);

    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleLogoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setMobileMenuOpen(false);

    if (location.pathname !== '/') {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-50 border-b border-black/15 bg-white transition-colors duration-150 dark:border-white/15 dark:bg-[#111114]">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Left: Berg Aegis.ai logo */}
          <a
            href="/"
            onClick={handleLogoClick}
            className="inline-flex items-center rounded-sm py-1 transition-opacity hover:opacity-80"
            aria-label="Berg Aegis.ai Home"
          >
            <BrandLogo size="nav" />
          </a>

          {/* Center: Desktop navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.sectionId}
                href={`/#${item.sectionId}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.sectionId);
                }}
                className="text-[14px] font-medium text-ink-secondary transition-colors duration-150 hover:text-ink dark:text-zinc-300 dark:hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Theme toggle + Request Early Access CTA + Mobile toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              aria-pressed={isDark}
              title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-black/15 bg-white text-ink transition-colors hover:bg-surface-subtle dark:border-white/20 dark:bg-[#17171B] dark:text-zinc-100 dark:hover:bg-[#1E1E24]"
            >
              {isDark ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <div className="hidden md:block">
              <Button
                variant="primary"
                size="sm"
                href="/#early-access"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('early-access');
                }}
              >
                Request Early Access
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-black/15 bg-white text-ink transition-colors hover:bg-surface-subtle dark:border-white/20 dark:bg-[#17171B] dark:text-zinc-100 dark:hover:bg-[#1E1E24] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-black/10 bg-white dark:border-white/10 dark:bg-[#111114] md:hidden"
        >
          <Container className="py-4">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.sectionId}
                  href={`/#${item.sectionId}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.sectionId);
                  }}
                  className="rounded-[4px] px-3 py-2.5 text-[15px] font-medium text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-ink dark:text-zinc-300 dark:hover:bg-[#1E1E24] dark:hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-3 border-t border-black/10 pt-3 dark:border-white/10">
                <Button
                  variant="primary"
                  size="md"
                  className="w-full"
                  href="/#early-access"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('early-access');
                  }}
                >
                  Request Early Access
                </Button>
              </div>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
};
