'use client';

import React, { forwardRef, ComponentPropsWithoutRef } from 'react';
import { cn } from '../../utils';

export interface OptionRowClassNames {
  row?: string;
  prefix?: string;
  labelArea?: string;
  label?: string;
  subLabel?: string;
  code?: string;
  checkbox?: string;
  checkMark?: string;
}

export interface OptionRowProps extends Omit<ComponentPropsWithoutRef<'div'>, 'prefix'> {
  /** Main label/description */
  label: React.ReactNode;
  /** Option code (e.g., V31, M35) */
  code?: string;
  /** Sub-label/note (shown in smaller text, often red) */
  subLabel?: React.ReactNode;
  /** Sub-label color */
  subLabelColor?: 'default' | 'red' | 'muted';
  /** Prefix like (A), (B), etc. */
  prefix?: string;
  /** Checkbox or X mark on the right */
  hasCheckbox?: boolean;
  /** Whether checkbox is checked */
  checked?: boolean;
  /** Border style */
  border?: 'none' | 'bottom' | 'dotted';
  /** Code width */
  codeWidth?: 'sm' | 'md' | 'lg';
  /** Font size */
  size?: 'xs' | 'sm' | 'md';
  /** onClick handler for checkbox */
  onCheck?: (checked: boolean) => void;
  classNames?: OptionRowClassNames;
}

export const OptionRow = forwardRef<HTMLDivElement, OptionRowProps>(({
  label,
  code,
  subLabel,
  subLabelColor = 'red',
  prefix,
  hasCheckbox = false,
  checked = false,
  border = 'none',
  codeWidth = 'md',
  size = 'sm',
  onCheck,
  className,
  classNames,
  ...props
}, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        'cc-option-row',
        `cc-option-row--border-${border}`,
        `cc-option-row--size-${size}`,
        className,
        classNames?.row
      )}
      {...props}
    >
      {prefix && <span className={cn('cc-option-row__prefix', classNames?.prefix)}>{prefix}</span>}
      <div className={cn('cc-option-row__label-area', classNames?.labelArea)}>
        <span className={cn('cc-option-row__label', classNames?.label)}>{label}</span>
        {subLabel && (
          <span
            className={cn(
              'cc-option-row__sub-label',
              `cc-option-row__sub-label--${subLabelColor}`,
              classNames?.subLabel
            )}
          >
            {subLabel}
          </span>
        )}
      </div>
      {code && (
        <span
          className={cn(
            'cc-option-row__code',
            `cc-option-row__code--width-${codeWidth}`,
            classNames?.code
          )}
        >
          {code}
        </span>
      )}
      {hasCheckbox && (
        <button
          type="button"
          className={cn(
            'cc-option-row__checkbox',
            checked && 'cc-option-row__checkbox--checked',
            classNames?.checkbox
          )}
          onClick={() => onCheck?.(!checked)}
          aria-checked={checked}
          role="checkbox"
        >
          {checked && <span className={cn('cc-option-row__check-mark', classNames?.checkMark)}>×</span>}
        </button>
      )}
    </div>
  );
});

OptionRow.displayName = 'OptionRow';
