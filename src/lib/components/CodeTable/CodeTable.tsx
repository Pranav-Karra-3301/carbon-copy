'use client';

import React, { forwardRef, ComponentPropsWithoutRef } from 'react';
import { cn } from '../../utils';

export interface CodeTableClassNames {
  table?: string;
}

export interface CodeTableProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  children: React.ReactNode;
  /** Show code column */
  showCode?: boolean;
  /** Code column position */
  codePosition?: 'left' | 'right';
  /** Show checkbox column */
  showCheckbox?: boolean;
  /** Border style */
  border?: 'none' | 'rows' | 'all' | 'dotted';
  /** Compact mode */
  compact?: boolean;
  classNames?: CodeTableClassNames;
}

export const CodeTable = forwardRef<HTMLDivElement, CodeTableProps>(({
  children,
  showCode = true,
  codePosition = 'left',
  showCheckbox = true,
  border = 'none',
  compact = true,
  className,
  classNames,
  ...props
}, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        'cc-code-table',
        `cc-code-table--code-${codePosition}`,
        `cc-code-table--border-${border}`,
        compact && 'cc-code-table--compact',
        !showCode && 'cc-code-table--hide-code',
        !showCheckbox && 'cc-code-table--hide-checkbox',
        className,
        classNames?.table
      )}
      {...props}
    >
      {children}
    </div>
  );
});

CodeTable.displayName = 'CodeTable';

export interface CodeTableRowClassNames {
  row?: string;
  code?: string;
  labelArea?: string;
  label?: string;
  subLabel?: string;
  checkbox?: string;
  checkMark?: string;
}

export interface CodeTableRowProps extends ComponentPropsWithoutRef<'div'> {
  /** Option code (e.g., ZW4, M35) */
  code?: string;
  /** Main label/description */
  label: React.ReactNode;
  /** Sub-label (smaller text, often conditions) */
  subLabel?: React.ReactNode;
  /** Sub-label color */
  subLabelColor?: 'default' | 'red' | 'muted';
  /** Whether checkbox is shown */
  hasCheckbox?: boolean;
  /** Whether checked */
  checked?: boolean;
  /** On check change */
  onCheck?: (checked: boolean) => void;
  /** Border style override */
  border?: 'none' | 'bottom' | 'dotted';
  classNames?: CodeTableRowClassNames;
}

export const CodeTableRow = forwardRef<HTMLDivElement, CodeTableRowProps>(({
  code,
  label,
  subLabel,
  subLabelColor = 'red',
  hasCheckbox = true,
  checked = false,
  onCheck,
  border,
  className,
  classNames,
  ...props
}, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        'cc-code-table__row',
        border && `cc-code-table__row--border-${border}`,
        className,
        classNames?.row
      )}
      {...props}
    >
      {code !== undefined && <span className={cn('cc-code-table__code', classNames?.code)}>{code}</span>}
      <div className={cn('cc-code-table__label-area', classNames?.labelArea)}>
        <span className={cn('cc-code-table__label', classNames?.label)}>{label}</span>
        {subLabel && (
          <span
            className={cn(
              'cc-code-table__sub-label',
              `cc-code-table__sub-label--${subLabelColor}`,
              classNames?.subLabel
            )}
          >
            {subLabel}
          </span>
        )}
      </div>
      {hasCheckbox && (
        <button
          type="button"
          className={cn(
            'cc-code-table__checkbox',
            checked && 'cc-code-table__checkbox--checked',
            classNames?.checkbox
          )}
          onClick={() => onCheck?.(!checked)}
          aria-checked={checked}
          role="checkbox"
        >
          {checked && <span className={cn('cc-code-table__check-mark', classNames?.checkMark)}>×</span>}
        </button>
      )}
    </div>
  );
});

CodeTableRow.displayName = 'CodeTableRow';
