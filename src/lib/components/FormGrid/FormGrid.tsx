import React, { forwardRef, ComponentPropsWithoutRef } from 'react';
import { cn } from '../../utils';

export interface FormGridClassNames {
  grid?: string;
}

export interface FormGridProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  children: React.ReactNode;
  columns?: number | 'auto' | string;
  gap?: 'none' | 'xs' | 'sm' | 'md' | 'lg';
  rowGap?: 'none' | 'xs' | 'sm' | 'md' | 'lg';
  alignItems?: 'start' | 'center' | 'end' | 'stretch';
  background?: 'none' | 'teal' | 'paper';
  bordered?: boolean;
  classNames?: FormGridClassNames;
}

export interface FormGridItemClassNames {
  item?: string;
}

export interface FormGridItemProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  children: React.ReactNode;
  colSpan?: number | 'full';
  rowSpan?: number;
  align?: 'left' | 'center' | 'right';
  valign?: 'top' | 'center' | 'bottom';
  classNames?: FormGridItemClassNames;
}

export const FormGrid = forwardRef<HTMLDivElement, FormGridProps>(({
  children,
  columns = 'auto',
  gap = 'sm',
  rowGap,
  alignItems = 'stretch',
  background = 'none',
  bordered = false,
  className,
  classNames,
  ...props
}, ref) => {
  const columnStyle = typeof columns === 'number'
    ? `repeat(${columns}, 1fr)`
    : columns === 'auto'
      ? 'repeat(auto-fit, minmax(120px, 1fr))'
      : columns;

  return (
    <div
      ref={ref}
      className={cn(
        'cc-form-grid',
        `cc-form-grid--gap-${gap}`,
        rowGap && `cc-form-grid--row-gap-${rowGap}`,
        `cc-form-grid--align-${alignItems}`,
        `cc-form-grid--bg-${background}`,
        bordered && 'cc-form-grid--bordered',
        className,
        classNames?.grid
      )}
      style={{ gridTemplateColumns: columnStyle }}
      {...props}
    >
      {children}
    </div>
  );
});

export const FormGridItem = forwardRef<HTMLDivElement, FormGridItemProps>(({
  children,
  colSpan,
  rowSpan,
  align = 'left',
  valign = 'center',
  className,
  classNames,
  ...props
}, ref) => {
  const style: React.CSSProperties = {
    gridColumn: colSpan === 'full' ? '1 / -1' : colSpan ? `span ${colSpan}` : undefined,
    gridRow: rowSpan ? `span ${rowSpan}` : undefined,
    textAlign: align,
    alignSelf: valign === 'top' ? 'start' : valign === 'bottom' ? 'end' : 'center',
  };

  return (
    <div
      ref={ref}
      className={cn('cc-form-grid__item', className, classNames?.item)}
      style={style}
      {...props}
    >
      {children}
    </div>
  );
});

FormGrid.displayName = 'FormGrid';
FormGridItem.displayName = 'FormGridItem';
