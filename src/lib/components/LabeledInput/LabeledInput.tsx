'use client';

import React, { forwardRef, ComponentPropsWithoutRef } from 'react';
import { cn } from '../../utils';

export interface LabeledInputClassNames {
  container?: string;
  label?: string;
  input?: string;
}

export interface LabeledInputProps extends Omit<ComponentPropsWithoutRef<'div'>, 'onChange'> {
  /** Field label */
  label: string;
  /** Current value */
  value?: string;
  /** Placeholder text */
  placeholder?: string;
  /** Input style variant */
  variant?: 'underline' | 'box' | 'dotted' | 'none';
  /** Layout direction */
  layout?: 'horizontal' | 'vertical' | 'stacked';
  /** Label width (for horizontal) */
  labelWidth?: 'auto' | 'sm' | 'md' | 'lg';
  /** Input width */
  inputWidth?: 'auto' | 'sm' | 'md' | 'lg' | 'full';
  /** Font size */
  size?: 'xs' | 'sm' | 'md';
  /** Whether value looks handwritten */
  handwritten?: boolean;
  /** Read only */
  readOnly?: boolean;
  /** onChange handler */
  onChange?: (value: string) => void;
  classNames?: LabeledInputClassNames;
}

export const LabeledInput = forwardRef<HTMLDivElement, LabeledInputProps>(({
  label,
  value = '',
  placeholder,
  variant = 'underline',
  layout = 'horizontal',
  labelWidth = 'auto',
  inputWidth = 'auto',
  size = 'sm',
  handwritten = false,
  readOnly = false,
  onChange,
  className,
  classNames,
  ...props
}, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        'cc-labeled-input',
        `cc-labeled-input--layout-${layout}`,
        `cc-labeled-input--size-${size}`,
        className,
        classNames?.container
      )}
      {...props}
    >
      <label
        className={cn(
          'cc-labeled-input__label',
          `cc-labeled-input__label--width-${labelWidth}`,
          classNames?.label
        )}
      >
        {label}
      </label>
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        readOnly={readOnly}
        onChange={(e) => onChange?.(e.target.value)}
        className={cn(
          'cc-labeled-input__input',
          `cc-labeled-input__input--variant-${variant}`,
          `cc-labeled-input__input--width-${inputWidth}`,
          handwritten && 'cc-labeled-input__input--handwritten',
          classNames?.input
        )}
      />
    </div>
  );
});

LabeledInput.displayName = 'LabeledInput';
