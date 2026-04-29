'use client';

import React, { forwardRef, useId, ComponentPropsWithoutRef } from 'react';
import { cn } from '../../utils';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectClassNames {
  root?: string;
  select?: string;
  icon?: string;
}

export interface SelectProps extends Omit<ComponentPropsWithoutRef<'select'>, 'size'> {
  /** Select options */
  options: SelectOption[];
  /** Placeholder text */
  placeholder?: string;
  /** Select variant */
  variant?: 'default' | 'underline' | 'ghost';
  /** Select size */
  size?: 'sm' | 'md' | 'lg';
  /** Whether the select has an error */
  error?: boolean;
  /** Whether the select should fill available width */
  fullWidth?: boolean;
  /** Custom class names for sub-components */
  classNames?: SelectClassNames;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(({
  options,
  placeholder,
  variant = 'default',
  size = 'md',
  error = false,
  fullWidth = false,
  disabled = false,
  className,
  classNames,
  id: providedId,
  ...props
}, ref) => {
  const generatedId = useId();
  const id = providedId || generatedId;

  const rootClasses = cn(
    'cc-select',
    `cc-select--variant-${variant}`,
    `cc-select--size-${size}`,
    error && 'cc-select--error',
    disabled && 'cc-select--disabled',
    fullWidth && 'cc-select--full-width',
    className,
    classNames?.root
  );

  return (
    <div className={rootClasses}>
      <select
        ref={ref}
        id={id}
        disabled={disabled}
        aria-invalid={error}
        className={cn('cc-select__field', classNames?.select)}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </select>
      <span className={cn('cc-select__icon', classNames?.icon)} aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 6l4 4 4-4" />
        </svg>
      </span>
    </div>
  );
});

Select.displayName = 'Select';
