'use client';

import React, { forwardRef, ComponentPropsWithoutRef } from 'react';
import { cn } from '../../utils';

export interface ButtonClassNames {
  root?: string;
  icon?: string;
  label?: string;
}

export interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  /** Button variant */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
  /** Button size */
  size?: 'sm' | 'md' | 'lg';
  /** Whether the button is in a loading state */
  loading?: boolean;
  /** Icon to display before the label */
  iconLeft?: React.ReactNode;
  /** Icon to display after the label */
  iconRight?: React.ReactNode;
  /** Whether the button should fill available width */
  fullWidth?: boolean;
  /** Custom class names for sub-components */
  classNames?: ButtonClassNames;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  iconLeft,
  iconRight,
  fullWidth = false,
  className,
  classNames,
  type = 'button',
  ...props
}, ref) => {
  const isDisabled = disabled || loading;

  const rootClasses = cn(
    'cc-button',
    `cc-button--variant-${variant}`,
    `cc-button--size-${size}`,
    loading && 'cc-button--loading',
    isDisabled && 'cc-button--disabled',
    fullWidth && 'cc-button--full-width',
    className,
    classNames?.root
  );

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      className={rootClasses}
      aria-busy={loading}
      {...props}
    >
      {loading && (
        <span className="cc-button__spinner" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" opacity="0.25" />
            <path d="M12 2a10 10 0 0 1 10 10" />
          </svg>
        </span>
      )}
      {iconLeft && !loading && (
        <span className={cn('cc-button__icon', 'cc-button__icon--left', classNames?.icon)}>
          {iconLeft}
        </span>
      )}
      {children && (
        <span className={cn('cc-button__label', classNames?.label)}>
          {children}
        </span>
      )}
      {iconRight && (
        <span className={cn('cc-button__icon', 'cc-button__icon--right', classNames?.icon)}>
          {iconRight}
        </span>
      )}
    </button>
  );
});

Button.displayName = 'Button';
