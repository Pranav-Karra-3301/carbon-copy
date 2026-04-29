'use client';

import React, { forwardRef, ComponentPropsWithoutRef } from 'react';
import { cn } from '../../utils';

export interface FormLayoutClassNames {
  layout?: string;
}

export interface FormLayoutProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  children: React.ReactNode;
  /** Preset layout template */
  template?: 'header-2col' | 'body-4col' | 'body-3col' | 'footer';
  /** Custom grid template */
  gridTemplate?: string;
  /** Gap between items */
  gap?: 'none' | 'xs' | 'sm';
  /** Border around layout */
  bordered?: boolean;
  /** Border weight */
  borderWeight?: 'thin' | 'medium';
  classNames?: FormLayoutClassNames;
}

export const FormLayout = forwardRef<HTMLDivElement, FormLayoutProps>(({
  children,
  template,
  gridTemplate,
  gap = 'none',
  bordered = false,
  borderWeight = 'thin',
  className,
  classNames,
  ...props
}, ref) => {
  const getTemplateStyle = () => {
    if (gridTemplate) return { gridTemplateColumns: gridTemplate };

    switch (template) {
      case 'header-2col':
        return { gridTemplateColumns: '1fr 1fr' };
      case 'body-4col':
        return { gridTemplateColumns: 'repeat(4, 1fr)' };
      case 'body-3col':
        return { gridTemplateColumns: 'repeat(3, 1fr)' };
      case 'footer':
        return { gridTemplateColumns: '1fr auto 1fr' };
      default:
        return {};
    }
  };

  return (
    <div
      ref={ref}
      className={cn(
        'cc-form-layout',
        template && `cc-form-layout--${template}`,
        `cc-form-layout--gap-${gap}`,
        bordered && 'cc-form-layout--bordered',
        `cc-form-layout--border-weight-${borderWeight}`,
        className,
        classNames?.layout
      )}
      style={getTemplateStyle()}
      {...props}
    >
      {children}
    </div>
  );
});

FormLayout.displayName = 'FormLayout';

export interface FormLayoutAreaClassNames {
  area?: string;
}

export interface FormLayoutAreaProps extends ComponentPropsWithoutRef<'div'> {
  children: React.ReactNode;
  /** Grid area name or span */
  area?: string;
  /** Column span */
  colSpan?: number;
  /** Row span */
  rowSpan?: number;
  /** Border configuration */
  border?: 'none' | 'all' | 'left' | 'right' | 'top' | 'bottom';
  /** Content alignment */
  align?: 'start' | 'center' | 'end' | 'stretch';
  classNames?: FormLayoutAreaClassNames;
}

export const FormLayoutArea = forwardRef<HTMLDivElement, FormLayoutAreaProps>(({
  children,
  area,
  colSpan,
  rowSpan,
  border = 'none',
  align = 'stretch',
  className,
  classNames,
  ...props
}, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        'cc-form-layout__area',
        `cc-form-layout__area--border-${border}`,
        `cc-form-layout__area--align-${align}`,
        className,
        classNames?.area
      )}
      style={{
        ...(area && { gridArea: area }),
        ...(colSpan && { gridColumn: `span ${colSpan}` }),
        ...(rowSpan && { gridRow: `span ${rowSpan}` }),
      }}
      {...props}
    >
      {children}
    </div>
  );
});

FormLayoutArea.displayName = 'FormLayoutArea';
