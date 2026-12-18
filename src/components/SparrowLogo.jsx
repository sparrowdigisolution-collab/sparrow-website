import React from 'react';
import logoInk from '../assets/sparrow-logo-ink.webp';
import logoLight from '../assets/sparrow-logo-light.webp';

/**
 * Official Sparrow lockup.
 * variant="dark"  -> for dark (espresso) surfaces, renders the cream wordmark
 * variant="light" -> for light (cream) surfaces, renders the espresso wordmark
 */
export default function SparrowLogo({ variant = 'dark', className = '', size = 'md' }) {
  const src = variant === 'light' ? logoInk : logoLight;
  const heights = { sm: 'h-10', md: 'h-12 sm:h-14', lg: 'h-16 sm:h-20' };

  return (
    <div className={`inline-flex items-center select-none group ${className}`}>
      <img
        src={src}
        alt="Sparrow IT & Digital Solutions"
        width="600"
        height="240"
        className={`${heights[size] || heights.md} w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]`}
      />
    </div>
  );
}
