import React from 'react';

export interface CardProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  image?: string;
  footer?: React.ReactNode;
  hover?: boolean;
  className?: string;
}

export default function Card({
  children,
  title,
  subtitle,
  image,
  footer,
  hover = true,
  className = '',
}: CardProps) {
  return (
    <div
      className={`
        bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden
        ${hover ? 'hover:shadow-md hover:border-slate-200/60 hover:-translate-y-1 transition-all duration-300 ease-out' : 'transition-all duration-300'}
        ${className}
      `}
    >
      {/* Imagen opcional */}
      {image && (
        <div className="h-48 overflow-hidden relative">
          <img
            src={image}
            alt={title || 'Card image'}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 via-transparent to-transparent pointer-events-none" />
        </div>
      )}

      {/* Contenido */}
      <div className="p-6 sm:p-8">
        {/* Header */}
        {(title || subtitle) && (
          <div className="mb-5">
            {subtitle && (
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{subtitle}</p>
            )}
            {title && (
              <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                {title}
              </h3>
            )}
          </div>
        )}

        {/* Body */}
        <div className="text-sm leading-relaxed text-slate-600 font-medium">{children}</div>
      </div>

      {/* Footer opcional */}
      {footer && (
        <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
          {footer}
        </div>
      )}
    </div>
  );
}
