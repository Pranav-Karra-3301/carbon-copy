'use client';

import React, { forwardRef, useId, createContext, useContext, ComponentPropsWithoutRef } from 'react';
import { cn } from '../../utils';

// Context for RadioGroup
interface RadioGroupContextValue {
  name: string;
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

// RadioGroup Component
export interface RadioGroupClassNames {
  root?: string;
}

export interface RadioGroupProps extends Omit<ComponentPropsWithoutRef<'div'>, 'onChange'> {
  /** Name attribute for all radio inputs */
  name?: string;
  /** Controlled value */
  value?: string;
  /** Default value for uncontrolled mode */
  defaultValue?: string;
  /** Callback when value changes */
  onChange?: (value: string) => void;
  /** Radio size */
  size?: 'sm' | 'md' | 'lg';
  /** Orientation of the group */
  orientation?: 'horizontal' | 'vertical';
  /** Whether all radios are disabled */
  disabled?: boolean;
  /** Custom class names */
  classNames?: RadioGroupClassNames;
  children: React.ReactNode;
}

export const RadioGroup = forwardRef<HTMLDivElement, RadioGroupProps>(({
  name: providedName,
  value,
  defaultValue,
  onChange,
  size = 'md',
  orientation = 'vertical',
  disabled = false,
  className,
  classNames,
  children,
  ...props
}, ref) => {
  const generatedName = useId();
  const name = providedName || generatedName;
  const [internalValue, setInternalValue] = React.useState(defaultValue);

  const currentValue = value !== undefined ? value : internalValue;

  const handleChange = (newValue: string) => {
    if (value === undefined) {
      setInternalValue(newValue);
    }
    onChange?.(newValue);
  };

  const rootClasses = cn(
    'cc-radio-group',
    `cc-radio-group--${orientation}`,
    disabled && 'cc-radio-group--disabled',
    className,
    classNames?.root
  );

  return (
    <RadioGroupContext.Provider value={{ name, value: currentValue, onChange: handleChange, disabled, size }}>
      <div ref={ref} role="radiogroup" className={rootClasses} {...props}>
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
});

RadioGroup.displayName = 'RadioGroup';

// Radio Component
export interface RadioClassNames {
  root?: string;
  input?: string;
  indicator?: string;
  label?: string;
}

export interface RadioProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'size'> {
  /** Radio value */
  value: string;
  /** Radio label */
  label?: string;
  /** Label position */
  labelPosition?: 'left' | 'right';
  /** Custom class names */
  classNames?: RadioClassNames;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(({
  value,
  label,
  labelPosition = 'right',
  disabled: radioDisabled,
  className,
  classNames,
  ...props
}, ref) => {
  const context = useContext(RadioGroupContext);
  const id = useId();

  if (!context) {
    throw new Error('Radio must be used within a RadioGroup');
  }

  const { name, value: groupValue, onChange, disabled: groupDisabled, size } = context;
  const isDisabled = radioDisabled || groupDisabled;
  const isChecked = groupValue === value;

  const handleChange = () => {
    if (!isDisabled) {
      onChange?.(value);
    }
  };

  const rootClasses = cn(
    'cc-radio',
    `cc-radio--size-${size}`,
    labelPosition === 'left' ? 'cc-radio--label-left' : 'cc-radio--label-right',
    isDisabled && 'cc-radio--disabled',
    isChecked && 'cc-radio--checked',
    className,
    classNames?.root
  );

  return (
    <label className={rootClasses}>
      <input
        ref={ref}
        type="radio"
        id={id}
        name={name}
        value={value}
        checked={isChecked}
        onChange={handleChange}
        disabled={isDisabled}
        className={cn('cc-radio__input', classNames?.input)}
        {...props}
      />
      <span className={cn('cc-radio__indicator', classNames?.indicator)} aria-hidden="true">
        <span className="cc-radio__dot" />
      </span>
      {label && <span className={cn('cc-radio__label', classNames?.label)}>{label}</span>}
    </label>
  );
});

Radio.displayName = 'Radio';
