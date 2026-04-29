'use client';

import React, { forwardRef, ComponentPropsWithoutRef } from 'react';
import { cn } from '../../utils';

export interface DenseGridClassNames {
  grid?: string;
}

export interface DenseGridProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  children: React.ReactNode;
  /** Number of columns or template string */
  columns?: number | string;
  /** Row template */
  rows?: string;
  /** Whether cells share borders (no gaps, collapsed borders) */
  collapsed?: boolean;
  /** Background variant */
  background?: 'none' | 'teal' | 'paper';
  /** Border around entire grid */
  bordered?: boolean;
  /** Border weight */
  borderWeight?: 'thin' | 'medium' | 'thick';
  classNames?: DenseGridClassNames;
}

export const DenseGrid = forwardRef<HTMLDivElement, DenseGridProps>(({
  children,
  columns = 1,
  rows,
  collapsed = true,
  background = 'none',
  bordered = false,
  borderWeight = 'thin',
  className,
  classNames,
  ...props
}, ref) => {
  const gridTemplateColumns = typeof columns === 'number'
    ? `repeat(${columns}, 1fr)`
    : columns;

  return (
    <div
      ref={ref}
      className={cn(
        'cc-dense-grid',
        collapsed && 'cc-dense-grid--collapsed',
        bordered && 'cc-dense-grid--bordered',
        `cc-dense-grid--bg-${background}`,
        `cc-dense-grid--border-${borderWeight}`,
        className,
        classNames?.grid
      )}
      style={{
        gridTemplateColumns,
        ...(rows && { gridTemplateRows: rows }),
      }}
      {...props}
    >
      {children}
    </div>
  );
});

DenseGrid.displayName = 'DenseGrid';

export interface DenseGridCellClassNames {
  cell?: string;
}

export interface DenseGridCellProps extends ComponentPropsWithoutRef<'div'> {
  children?: React.ReactNode;
  /** Column span */
  colSpan?: number;
  /** Row span */
  rowSpan?: number;
  /** Cell padding */
  padding?: 'none' | 'xs' | 'sm' | 'md';
  /** Text alignment */
  align?: 'left' | 'center' | 'right';
  /** Vertical alignment */
  valign?: 'top' | 'middle' | 'bottom';
  /** Border on specific sides */
  borderTop?: boolean;
  borderRight?: boolean;
  borderBottom?: boolean;
  borderLeft?: boolean;
  /** All borders */
  bordered?: boolean;
  /** Text color variant */
  textColor?: 'default' | 'red' | 'navy' | 'muted';
  /** Font weight */
  weight?: 'normal' | 'medium' | 'bold';
  /** Text transform */
  transform?: 'none' | 'uppercase';
  /** Font size */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  classNames?: DenseGridCellClassNames;
}

export const DenseGridCell = forwardRef<HTMLDivElement, DenseGridCellProps>(({
  children,
  colSpan,
  rowSpan,
  padding = 'sm',
  align = 'left',
  valign = 'middle',
  borderTop,
  borderRight,
  borderBottom,
  borderLeft,
  bordered,
  textColor = 'default',
  weight = 'normal',
  transform = 'none',
  size = 'sm',
  className,
  classNames,
  ...props
}, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        'cc-dense-grid__cell',
        `cc-dense-grid__cell--padding-${padding}`,
        `cc-dense-grid__cell--align-${align}`,
        `cc-dense-grid__cell--valign-${valign}`,
        `cc-dense-grid__cell--text-${textColor}`,
        `cc-dense-grid__cell--weight-${weight}`,
        `cc-dense-grid__cell--size-${size}`,
        transform === 'uppercase' && 'cc-dense-grid__cell--uppercase',
        bordered && 'cc-dense-grid__cell--bordered',
        borderTop && 'cc-dense-grid__cell--border-top',
        borderRight && 'cc-dense-grid__cell--border-right',
        borderBottom && 'cc-dense-grid__cell--border-bottom',
        borderLeft && 'cc-dense-grid__cell--border-left',
        className,
        classNames?.cell
      )}
      style={{
        ...(colSpan && { gridColumn: `span ${colSpan}` }),
        ...(rowSpan && { gridRow: `span ${rowSpan}` }),
      }}
      {...props}
    >
      {children}
    </div>
  );
});

DenseGridCell.displayName = 'DenseGridCell';
