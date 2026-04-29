'use client';

import React, { forwardRef, useId, ComponentPropsWithoutRef } from 'react';
import { cn } from '../../utils';

export interface SwitchClassNames {
  root?: string;
  input?: string;
  track?: string;
  thumb?: string;
  label?: string;
}

export interface SwitchProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'size' | 'onChange'> {
  /** Switch label */
  label?: string;
  /** Label position */
  labelPosition?: 'left' | 'right';
  /** Switch size */
  size?: 'sm' | 'md' | 'lg';
  /** Controlled checked state */
  checked?: boolean;
  /** Default checked state for uncontrolled mode */
  defaultChecked?: boolean;
  /** Callback when checked state changes */
  onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void;
  /** Custom class names */
  classNames?: SwitchClassNames;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(({
  label,
  labelPosition = 'right',
  size = 'md',
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  className,
  classNames,
  id: providedId,
  ...props
}, ref) => {
  const generatedId = useId();
  const id = providedId || generatedId;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(event.target.checked, event);
  };

  const rootClasses = cn(
    'cc-switch',
    `cc-switch--size-${size}`,
    labelPosition === 'left' ? 'cc-switch--label-left' : 'cc-switch--label-right',
    disabled && 'cc-switch--disabled',
    className,
    classNames?.root
  );

  return (
    <label className={rootClasses}>
      <input
        ref={ref}
        type="checkbox"
        role="switch"
        id={id}
        checked={checked}
        defaultChecked={defaultChecked}
        onChange={handleChange}
        disabled={disabled}
        className={cn('cc-switch__input', classNames?.input)}
        {...props}
      />
      <span className={cn('cc-switch__track', classNames?.track)} aria-hidden="true">
        <span className={cn('cc-switch__thumb', classNames?.thumb)} />
      </span>
      {label && <span className={cn('cc-switch__label', classNames?.label)}>{label}</span>}
    </label>
  );
});

Switch.displayName = 'Switch';
