import React from 'react';
import styles from './Input.module.css';

export interface InputProps {
  label?: string;
  type?: 'text' | 'email' | 'password' | 'number';
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  helperText?: string;
  icon?: React.ReactNode;
}

export default function Input({
  label,
  type = 'text',
  placeholder = ' ',
  value,
  onChange,
  error,
  disabled = false,
  required = false,
  helperText,
  icon,
}: InputProps) {
  return (
    <div className="mb-5">
      <div className={`${styles.inputWrapper} ${icon ? styles.hasIcon : ''}`}>
        {/* Icono opcional */}
        {icon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 z-10 transition-colors duration-250">
            {icon}
          </div>
        )}

        {/* Input */}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          required={required}
          placeholder={placeholder}
          className={`
            ${styles.input}
            ${error ? styles.error : ''}
            ${icon ? 'pl-11' : 'pl-4'}
            w-full
            pr-4 py-3.5
            text-zinc-900
            text-sm
            font-medium
            border border-zinc-200
            rounded-xl
            outline-none
            disabled:bg-zinc-50 disabled:text-zinc-400 disabled:cursor-not-allowed
          `}
        />

        {/* Label flotante */}
        {label && (
          <label className={styles.floatingLabel}>
            {label}
            {required && <span className="text-rose-500 ml-0.5">*</span>}
          </label>
        )}
      </div>

      {/* Mensaje de error o ayuda */}
      {error ? (
        <p className={styles.errorMessage}>
          <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          {error}
        </p>
      ) : helperText ? (
        <p className="text-slate-400 text-xs mt-1.5 pl-1">{helperText}</p>
      ) : null}
    </div>
  );
}
