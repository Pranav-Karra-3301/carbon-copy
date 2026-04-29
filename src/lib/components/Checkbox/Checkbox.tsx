'use client';

import React, { forwardRef, useId, ComponentPropsWithoutRef } from 'react';
import { cn } from '../../utils';

export interface CheckboxClassNames {
  root?: string;
  input?: string;
  box?: string;
  mark?: string;
  label?: string;
}

export interface CheckboxProps extends Omit<ComponentPropsWithoutRef<'input'>, 'onChange' | 'size' | 'type'> {
  /** Label text displayed next to the checkbox */
  label?: string;
  /** Controlled checked state */
  checked?: boolean;
  /** Default checked state for uncontrolled mode */
  defaultChecked?: boolean;
  /** Callback when checked state changes */
  onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void;
  /** Checkbox size */
  size?: 'sm' | 'md' | 'lg';
  /** Style of the check mark */
  markStyle?: 'x' | 'check' | 'fill';
  /** Position of the label relative to the checkbox */
  labelPosition?: 'left' | 'right';
  /** Custom class names for sub-components */
  classNames?: CheckboxClassNames;
  /** ARIA label for accessibility */
  'aria-label'?: string;
  /** ID of element that describes this checkbox */
  'aria-describedby'?: string;
  /** ID of element containing error message */
  'aria-errormessage'?: string;
  /** Whether the checkbox is in an invalid state */
  'aria-invalid'?: boolean;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(({
  label,
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  name,
  value,
  size = 'md',
  markStyle = 'x',
  labelPosition = 'right',
  className,
  classNames,
  required = false,
  'aria-label': ariaLabel,
  'aria-describedby': ariaDescribedBy,
  'aria-errormessage': ariaErrorMessage,
  'aria-invalid': ariaInvalid,
  id: providedId,
  ...props
}, ref) => {
  const generatedId = useId();
  const id = providedId || generatedId;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(event.target.checked, event);
  };

  const rootClasses = cn(
    'cc-checkbox',
    `cc-checkbox--size-${size}`,
    labelPosition === 'left' ? 'cc-checkbox--label-left' : 'cc-checkbox--label-right',
    disabled && 'cc-checkbox--disabled',
    className,
    classNames?.root
  );

  return (
    <label className={rootClasses}>
      <input
        ref={ref}
        type="checkbox"
        id={id}
        name={name}
        value={value}
        checked={checked}
        defaultChecked={defaultChecked}
        onChange={handleChange}
        disabled={disabled}
        required={required}
        className={cn('cc-checkbox__input', classNames?.input)}
        aria-label={ariaLabel || label}
        aria-describedby={ariaDescribedBy}
        aria-errormessage={ariaErrorMessage}
        aria-invalid={ariaInvalid}
        {...props}
      />
      <span className={cn('cc-checkbox__box', classNames?.box)} aria-hidden="true">
        <svg
          className={cn(
            'cc-checkbox__mark',
            markStyle === 'fill' && 'cc-checkbox__mark--fill',
            classNames?.mark
          )}
          viewBox="0 0 16 16"
        >
          {markStyle === 'x' && (
            <>
              <line x1="3" y1="3" x2="13" y2="13" />
              <line x1="13" y1="3" x2="3" y2="13" />
            </>
          )}
          {markStyle === 'check' && (
            <polyline points="3,8 6,12 13,4" />
          )}
          {markStyle === 'fill' && (
            <rect x="3" y="3" width="10" height="10" />
          )}
        </svg>
      </span>
      {label && <span className={cn('cc-checkbox__label', classNames?.label)}>{label}</span>}
    </label>
  );
});

Checkbox.displayName = 'Checkbox';
