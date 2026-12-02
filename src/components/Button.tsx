import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary';

interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#051A24] text-white shadow-[0_1px_2px_0_rgba(5,26,36,0.1),0_4px_4px_0_rgba(5,26,36,0.09),0_9px_6px_0_rgba(5,26,36,0.05),0_17px_7px_0_rgba(5,26,36,0.01),0_26px_7px_0_rgba(5,26,36,0),inset_0_2px_8px_0_rgba(255,255,255,0.5)] hover:bg-[#0B2836]',
  secondary:
    'bg-white text-[#051A24] shadow-[0_0_0_0.5px_rgba(0,0,0,0.05),0_4px_30px_rgba(0,0,0,0.08)] hover:bg-[#F8FBFD]',
  tertiary:
    'bg-white text-[#051A24] shadow-[0_0_0_0.5px_rgba(5,26,36,0.08),0_1px_2px_0_rgba(5,26,36,0.08),0_4px_12px_rgba(5,26,36,0.08),0_10px_24px_rgba(5,26,36,0.05),inset_0_2px_6px_0_rgba(255,255,255,0.9)] hover:bg-[#F8FBFD]',
};

export function Button({
  children,
  variant = 'primary',
  href,
  target,
  rel,
  onClick,
  className = '',
  type = 'button',
  ariaLabel,
}: ButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-medium tracking-tight transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer whitespace-nowrap select-none';

  const combinedClasses = `${baseClasses} ${VARIANT_CLASSES[variant]} ${className}`;

  if (href) {
    const computedRel = target === '_blank' ? rel ?? 'noopener noreferrer' : rel;
    return (
      <a
        href={href}
        target={target}
        rel={computedRel}
        onClick={onClick}
        className={combinedClasses}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={combinedClasses}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
