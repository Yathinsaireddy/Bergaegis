import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { HeroSection } from '../sections/HeroSection';
import { ProblemSection } from '../sections/ProblemSection';
import { PhilosophySection } from '../sections/PhilosophySection';
import { AirlockSection } from '../sections/AirlockSection';
import { ArchitectureSection } from '../sections/ArchitectureSection';
import { EarlyAccessSection } from '../sections/EarlyAccessSection';
import { CompanySection } from '../sections/CompanySection';

interface LocationState {
  scrollTo?: string;
}

export const HomePage: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    const state = location.state as LocationState | null;
    const hashTarget = location.hash ? location.hash.replace('#', '') : '';
    const targetId = state?.scrollTo || hashTarget;

    if (targetId) {
      const timer = window.setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [location]);

  return (
    <main>
      <HeroSection />
      <ProblemSection />
      <PhilosophySection />
      <AirlockSection />
      <ArchitectureSection />
      <EarlyAccessSection />
      <CompanySection />
    </main>
  );
};
