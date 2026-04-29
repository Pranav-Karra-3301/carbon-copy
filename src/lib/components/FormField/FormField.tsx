'use client';

import React, { forwardRef, useId, ComponentPropsWithoutRef } from 'react';
import { cn } from '../../utils';

export interface FormFieldClassNames {
  root?: string;
  label?: string;
  required?: string;
  inputWrapper?: string;
  input?: string;
  helperText?: string;
  errorText?: string;
}

export interface FormFieldProps extends Omit<ComponentPropsWithoutRef<'input'>, 'onChange' | 'size'> {
  /** Label text */
  label?: string;
  /** Input type */
  type?: 'text' | 'number' | 'date' | 'email' | 'tel' | 'password' | 'search' | 'url';
  /** Controlled value */
  value?: string | number;
  /** Default value for uncontrolled mode */
  defaultValue?: string | number;
  /** Callback when value changes */
  onChange?: (value: string, event: React.ChangeEvent<HTMLInputElement>) => void;
  /** Helper text displayed below input */
  helperText?: string;
  /** Error state - boolean or error message string */
  error?: boolean | string;
  /** Input size variant */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** Visual variant */
  variant?: 'default' | 'underline' | 'boxed' | 'minimal' | 'handwriting' | 'none' | 'dotted';
  /** Text alignment */
  align?: 'left' | 'center' | 'right';
  /** Label position relative to input */
  labelPosition?: 'top' | 'left' | 'inline';
  /** Fixed label width (for alignment) */
  labelWidth?: string;
  /** Whether to fill available width */
  fullWidth?: boolean;
  /** Custom class names for sub-components */
  classNames?: FormFieldClassNames;
  /** ARIA label */
  'aria-label'?: string;
  /** ID of element that describes this input */
  'aria-describedby'?: string;
  /** ID of element containing error message */
  'aria-errormessage'?: string;
}

export const FormField = forwardRef<HTMLInputElement, FormFieldProps>(({
  label,
  type = 'text',
  placeholder,
  value,
  defaultValue,
  onChange,
  onBlur,
  onFocus,
  disabled = false,
  readOnly = false,
  required = false,
  name,
  helperText,
  error,
  size = 'md',
  variant = 'default',
  align = 'left',
  maxLength,
  min,
  max,
  step,
  pattern,
  autoComplete,
  className,
  classNames,
  labelPosition = 'top',
  labelWidth,
  fullWidth = false,
  id: providedId,
  'aria-label': ariaLabel,
  'aria-describedby': ariaDescribedBy,
  'aria-errormessage': ariaErrorMessage,
  ...props
}, ref) => {
  const generatedId = useId();
  const id = providedId || generatedId;
  const errorId = useId();
  const helperId = useId();

  const hasError = Boolean(error);
  const errorMessage = typeof error === 'string' ? error : undefined;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(event.target.value, event);
  };

  const describedBy = [
    ariaDescribedBy,
    helperText ? helperId : undefined,
    errorMessage ? errorId : undefined,
  ].filter(Boolean).join(' ') || undefined;

  const rootClasses = cn(
    'cc-form-field',
    `cc-form-field--position-${labelPosition}`,
    `cc-form-field--variant-${variant}`,
    `cc-form-field--size-${size}`,
    hasError && 'cc-form-field--has-error',
    disabled && 'cc-form-field--disabled',
    fullWidth && 'cc-form-field--full-width',
    className,
    classNames?.root
  );

  return (
    <div className={rootClasses}>
      {label && (
        <label
          htmlFor={id}
          className={cn('cc-form-field__label', classNames?.label)}
          style={labelWidth ? { width: labelWidth } : undefined}
        >
          {label}
          {required && (
            <span className={cn('cc-form-field__required', classNames?.required)} aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <div className={cn('cc-form-field__input-wrapper', classNames?.inputWrapper)}>
        <input
          ref={ref}
          id={id}
          type={type}
          name={name}
          value={value}
          defaultValue={defaultValue}
          placeholder={placeholder}
          onChange={handleChange}
          onBlur={onBlur}
          onFocus={onFocus}
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          maxLength={maxLength}
          min={min}
          max={max}
          step={step}
          pattern={pattern}
          autoComplete={autoComplete}
          className={cn('cc-form-field__input', classNames?.input)}
          style={{ textAlign: align }}
          aria-label={ariaLabel || label}
          aria-describedby={describedBy}
          aria-errormessage={errorMessage ? (ariaErrorMessage || errorId) : ariaErrorMessage}
          aria-invalid={hasError}
          aria-required={required}
          {...props}
        />
      </div>
      {helperText && !hasError && (
        <span
          id={helperId}
          className={cn('cc-form-field__helper-text', classNames?.helperText)}
        >
          {helperText}
        </span>
      )}
      {errorMessage && (
        <span
          id={errorId}
          className={cn('cc-form-field__error-text', classNames?.errorText)}
          role="alert"
        >
          {errorMessage}
        </span>
      )}
    </div>
  );
});

FormField.displayName = 'FormField';
