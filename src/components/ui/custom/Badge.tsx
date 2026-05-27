import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'error' | 'warning' | 'info' | 'neutral';
  size?: 'sm' | 'md' | 'lg';
  rounded?: boolean;
  className?: string;
}

export default function Badge({
  children,
  variant = 'neutral',
  size = 'md',
  rounded = false,
  className = '',
}: BadgeProps) {
  const variantClasses = {
    success: 'bg-emerald-50 text-emerald-700 border-emerald-200/50',
    error: 'bg-rose-50 text-rose-700 border-rose-200/50',
    warning: 'bg-amber-50 text-amber-700 border-amber-200/50',
    info: 'bg-indigo-50 text-indigo-700 border-indigo-200/50',
    neutral: 'bg-slate-50 text-slate-700 border-slate-200/50',
  };

  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5 font-bold tracking-wide uppercase',
    md: 'text-[11px] px-2.5 py-1 font-bold uppercase tracking-wide',
    lg: 'text-xs px-3.5 py-1.5 font-bold uppercase tracking-wider',
  };

  return (
    <span
      className={`
        inline-flex items-center justify-center
        border
        shadow-[0_1px_2px_rgba(0,0,0,0.02)]
        transition-all duration-200
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${rounded ? 'rounded-full' : 'rounded-lg'}
        ${className}
      `}
    >
      {children}
    </span>
  );
}
