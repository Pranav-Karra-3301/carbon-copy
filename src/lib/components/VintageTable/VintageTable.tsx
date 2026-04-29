import React, { forwardRef, ComponentPropsWithoutRef, ReactNode } from 'react';
import { cn } from '../../utils';

// ============ TYPE DEFINITIONS ============

export interface VintageTableClassNames {
  table?: string;
  caption?: string;
}

export interface VintageTableProps extends Omit<ComponentPropsWithoutRef<'table'>, 'children'> {
  children: ReactNode;
  caption?: string;
  variant?: 'default' | 'dense' | 'ledger' | 'dotted';
  borderStyle?: 'thin' | 'medium' | 'thick';
  background?: 'teal' | 'paper' | 'none';
  classNames?: VintageTableClassNames;
}

export interface VintageTableRowClassNames {
  row?: string;
}

export interface VintageTableRowProps extends Omit<ComponentPropsWithoutRef<'tr'>, 'children'> {
  children: ReactNode;
  variant?: 'default' | 'header' | 'subheader' | 'total' | 'highlighted';
  classNames?: VintageTableRowClassNames;
}

export interface VintageTableCellClassNames {
  cell?: string;
}

export interface VintageTableCellProps extends Omit<ComponentPropsWithoutRef<'td'>, 'onClick'> {
  children?: ReactNode;
  colSpan?: number;
  rowSpan?: number;
  as?: 'th' | 'td';
  align?: 'left' | 'center' | 'right';
  valign?: 'top' | 'middle' | 'bottom';
  variant?: 'default' | 'header' | 'label' | 'value' | 'red';
  width?: string | number;
  minWidth?: string | number;
  borderRight?: boolean;
  borderBottom?: boolean;
  borderLeft?: boolean;
  borderTop?: boolean;
  noBorder?: boolean;
  onClick?: () => void;
  scope?: 'row' | 'col' | 'rowgroup' | 'colgroup';
  classNames?: VintageTableCellClassNames;
}

export interface VintageTableHeaderClassNames {
  header?: string;
}

export interface VintageTableHeaderProps extends Omit<ComponentPropsWithoutRef<'th'>, 'align'> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'section';
  colSpan?: number;
  align?: 'left' | 'center' | 'right';
  classNames?: VintageTableHeaderClassNames;
}

// ============ COMPONENTS ============

export const VintageTable = forwardRef<HTMLTableElement, VintageTableProps>(({
  children,
  caption,
  variant = 'default',
  borderStyle = 'thin',
  background = 'teal',
  className,
  classNames,
  ...props
}, ref) => {
  return (
    <table
      ref={ref}
      className={cn(
        'cc-vintage-table',
        `cc-vintage-table--${variant}`,
        `cc-vintage-table--border-${borderStyle}`,
        `cc-vintage-table--bg-${background}`,
        className,
        classNames?.table
      )}
      {...props}
    >
      {caption && <caption className={cn('cc-vintage-table__caption', classNames?.caption)}>{caption}</caption>}
      {children}
    </table>
  );
});

export const VintageTableRow = forwardRef<HTMLTableRowElement, VintageTableRowProps>(({
  children,
  variant = 'default',
  className,
  classNames,
  ...props
}, ref) => {
  return (
    <tr
      ref={ref}
      className={cn(
        'cc-vintage-table__row',
        `cc-vintage-table__row--${variant}`,
        className,
        classNames?.row
      )}
      {...props}
    >
      {children}
    </tr>
  );
});

export const VintageTableCell = forwardRef<HTMLTableCellElement, VintageTableCellProps>(({
  children,
  colSpan,
  rowSpan,
  as: Component = 'td',
  align = 'left',
  valign = 'middle',
  variant = 'default',
  width,
  minWidth,
  borderRight,
  borderBottom,
  borderLeft,
  borderTop,
  noBorder,
  className,
  classNames,
  onClick,
  scope,
  ...props
}, ref) => {
  const style: React.CSSProperties = {
    textAlign: align,
    verticalAlign: valign,
    width: typeof width === 'number' ? `${width}px` : width,
    minWidth: typeof minWidth === 'number' ? `${minWidth}px` : minWidth,
  };

  return (
    <Component
      ref={ref as React.Ref<HTMLTableCellElement>}
      colSpan={colSpan}
      rowSpan={rowSpan}
      className={cn(
        'cc-vintage-table__cell',
        `cc-vintage-table__cell--${variant}`,
        borderRight && 'cc-vintage-table__cell--border-right',
        borderBottom && 'cc-vintage-table__cell--border-bottom',
        borderLeft && 'cc-vintage-table__cell--border-left',
        borderTop && 'cc-vintage-table__cell--border-top',
        noBorder && 'cc-vintage-table__cell--no-border',
        onClick && 'cc-vintage-table__cell--clickable',
        className,
        classNames?.cell
      )}
      style={style}
      onClick={onClick}
      scope={scope}
      tabIndex={onClick ? 0 : undefined}
      role={onClick ? 'button' : undefined}
      onKeyDown={onClick ? (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      } : undefined}
      {...props}
    >
      {children}
    </Component>
  );
});

export const VintageTableHeader = forwardRef<HTMLTableCellElement, VintageTableHeaderProps>(({
  children,
  variant = 'primary',
  colSpan,
  align = 'left',
  className,
  classNames,
  ...props
}, ref) => {
  return (
    <th
      ref={ref}
      colSpan={colSpan}
      className={cn(
        'cc-vintage-table__header',
        `cc-vintage-table__header--${variant}`,
        className,
        classNames?.header
      )}
      style={{ textAlign: align }}
      scope="col"
      {...props}
    >
      {children}
    </th>
  );
});

VintageTable.displayName = 'VintageTable';
VintageTableRow.displayName = 'VintageTableRow';
VintageTableCell.displayName = 'VintageTableCell';
VintageTableHeader.displayName = 'VintageTableHeader';
