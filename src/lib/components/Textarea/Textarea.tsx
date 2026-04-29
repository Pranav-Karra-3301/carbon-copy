'use client';

import React, { forwardRef, useId, ComponentPropsWithoutRef } from 'react';
import { cn } from '../../utils';

export interface TextareaClassNames {
  root?: string;
  textarea?: string;
}

export interface TextareaProps extends Omit<ComponentPropsWithoutRef<'textarea'>, 'size'> {
  /** Textarea variant */
  variant?: 'default' | 'underline' | 'ghost';
  /** Textarea size */
  size?: 'sm' | 'md' | 'lg';
  /** Whether the textarea has an error */
  error?: boolean;
  /** Whether the textarea should fill available width */
  fullWidth?: boolean;
  /** Whether to allow vertical resizing */
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
  /** Custom class names for sub-components */
  classNames?: TextareaClassNames;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(({
  variant = 'default',
  size = 'md',
  error = false,
  fullWidth = false,
  resize = 'vertical',
  disabled = false,
  className,
  classNames,
  id: providedId,
  rows = 4,
  ...props
}, ref) => {
  const generatedId = useId();
  const id = providedId || generatedId;

  const rootClasses = cn(
    'cc-textarea',
    `cc-textarea--variant-${variant}`,
    `cc-textarea--size-${size}`,
    `cc-textarea--resize-${resize}`,
    error && 'cc-textarea--error',
    disabled && 'cc-textarea--disabled',
    fullWidth && 'cc-textarea--full-width',
    className,
    classNames?.root
  );

  return (
    <div className={rootClasses}>
      <textarea
        ref={ref}
        id={id}
        rows={rows}
        disabled={disabled}
        aria-invalid={error}
        className={cn('cc-textarea__field', classNames?.textarea)}
        {...props}
      />
    </div>
  );
});

Textarea.displayName = 'Textarea';
