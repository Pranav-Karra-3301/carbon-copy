'use client';

import React, { forwardRef, useId, ComponentPropsWithoutRef } from 'react';
import { cn } from '../../utils';

export interface InputClassNames {
  root?: string;
  input?: string;
  iconLeft?: string;
  iconRight?: string;
}

export interface InputProps extends Omit<ComponentPropsWithoutRef<'input'>, 'size'> {
  /** Input variant */
  variant?: 'default' | 'underline' | 'ghost';
  /** Input size */
  size?: 'sm' | 'md' | 'lg';
  /** Icon to display on the left */
  iconLeft?: React.ReactNode;
  /** Icon to display on the right */
  iconRight?: React.ReactNode;
  /** Whether the input has an error */
  error?: boolean;
  /** Whether the input should fill available width */
  fullWidth?: boolean;
  /** Custom class names for sub-components */
  classNames?: InputClassNames;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({
  variant = 'default',
  size = 'md',
  iconLeft,
  iconRight,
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
    'cc-input',
    `cc-input--variant-${variant}`,
    `cc-input--size-${size}`,
    error && 'cc-input--error',
    disabled && 'cc-input--disabled',
    fullWidth && 'cc-input--full-width',
    !!iconLeft && 'cc-input--has-icon-left',
    !!iconRight && 'cc-input--has-icon-right',
    className,
    classNames?.root
  );

  return (
    <div className={rootClasses}>
      {iconLeft && (
        <span className={cn('cc-input__icon', 'cc-input__icon--left', classNames?.iconLeft)}>
          {iconLeft}
        </span>
      )}
      <input
        ref={ref}
        id={id}
        disabled={disabled}
        aria-invalid={error}
        className={cn('cc-input__field', classNames?.input)}
        {...props}
      />
      {iconRight && (
        <span className={cn('cc-input__icon', 'cc-input__icon--right', classNames?.iconRight)}>
          {iconRight}
        </span>
      )}
    </div>
  );
});

Input.displayName = 'Input';
