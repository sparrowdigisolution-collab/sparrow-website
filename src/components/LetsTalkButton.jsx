import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function LetsTalkButton({
  onClick,
  label = "Let's talk",
  size = 'md',
  className = '',
}) {
  const sizeClasses = {
    sm: 'px-5 py-2 text-xs rounded-full',
    md: 'px-6 py-2.5 text-xs sm:text-sm rounded-full',
    lg: 'px-8 py-3.5 text-sm sm:text-base rounded-full',
  };

  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 font-semibold text-[#1a110a] bg-gradient-to-br from-[#ecc36b] to-[#b8862b] hover:from-[#f2cd7c] hover:to-[#c4922f] transition-all shadow-[0_6px_18px_rgba(184,134,43,0.35)] hover:shadow-[0_8px_24px_rgba(184,134,43,0.5)] hover:-translate-y-px active:scale-95 cursor-pointer font-sans ${sizeClasses[size]} ${className}`}
    >
      {label}
      <ArrowRight className="w-4 h-4" aria-hidden="true" />
    </button>
  );
}
