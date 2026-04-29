import React, { forwardRef, ComponentPropsWithoutRef } from 'react';
import { cn } from '../../utils';

export interface StrikethroughCellClassNames {
  cell?: string;
  content?: string;
  pattern?: string;
}

export interface StrikethroughCellProps extends Omit<ComponentPropsWithoutRef<'td'>, 'children'> {
  children?: React.ReactNode;
  direction?: 'diagonal-down' | 'diagonal-up' | 'horizontal' | 'both';
  lineWeight?: 'thin' | 'medium' | 'thick';
  colSpan?: number;
  rowSpan?: number;
  as?: 'th' | 'td';
  classNames?: StrikethroughCellClassNames;
}

export const StrikethroughCell = forwardRef<HTMLTableCellElement, StrikethroughCellProps>(({
  children,
  direction = 'both',
  lineWeight = 'thin',
  colSpan,
  rowSpan,
  as: Component = 'td',
  className,
  classNames,
  'aria-label': ariaLabel = 'Not applicable',
  ...props
}, ref) => {
  return (
    <Component
      ref={ref as React.Ref<HTMLTableCellElement>}
      colSpan={colSpan}
      rowSpan={rowSpan}
      className={cn(
        'cc-strikethrough-cell',
        `cc-strikethrough-cell--${direction}`,
        `cc-strikethrough-cell--${lineWeight}`,
        className,
        classNames?.cell
      )}
      aria-label={ariaLabel}
      {...props}
    >
      {children && <span className={cn('cc-strikethrough-cell__content', classNames?.content)}>{children}</span>}
      <div className={cn('cc-strikethrough-cell__pattern', classNames?.pattern)} aria-hidden="true" />
    </Component>
  );
});

StrikethroughCell.displayName = 'StrikethroughCell';
