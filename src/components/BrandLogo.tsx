import React from 'react';
import bergaegisLogo from '../assets/bergaegis-logo.png';

interface BrandLogoProps {
  className?: string;
  size?: 'nav' | 'footer';
  inverted?: boolean;
}

const SIZE_CLASSES: Record<'nav' | 'footer', string> = {
  nav: 'h-9 w-auto sm:h-10',
  footer: 'h-11 w-auto sm:h-12',
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'nav',
  inverted = false,
}) => {
  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <img
        src={bergaegisLogo}
        alt="Berg Aegis.ai"
        width={1024}
        height={341}
        className={`object-contain ${SIZE_CLASSES[size]} ${
          inverted ? 'brightness-0 invert' : 'dark:brightness-0 dark:invert'
        }`}
      />
    </span>
  );
};
