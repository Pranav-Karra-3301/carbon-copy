'use client';

import React, { forwardRef, ComponentPropsWithoutRef } from 'react';
import { cn } from '../../utils';

export interface CompactSectionClassNames {
  section?: string;
  header?: string;
  titleText?: string;
  asterisk?: string;
  content?: string;
}

export interface CompactSectionProps extends Omit<ComponentPropsWithoutRef<'section'>, 'title' | 'children'> {
  children: React.ReactNode;
  /** Section title */
  title?: React.ReactNode;
  /** Title color */
  titleColor?: 'red' | 'navy' | 'default';
  /** Whether title has asterisk */
  hasAsterisk?: boolean;
  /** Border configuration */
  border?: 'none' | 'all' | 'top' | 'bottom' | 'left' | 'right' | 'horizontal' | 'vertical';
  /** Border weight */
  borderWeight?: 'thin' | 'medium' | 'thick';
  /** Internal padding */
  padding?: 'none' | 'xs' | 'sm' | 'md';
  /** Whether content flows in columns */
  columns?: 1 | 2 | 3 | 4;
  /** Column gap */
  columnGap?: 'none' | 'xs' | 'sm';
  classNames?: CompactSectionClassNames;
}

export const CompactSection = forwardRef<HTMLElement, CompactSectionProps>(({
  children,
  title,
  titleColor = 'navy',
  hasAsterisk = false,
  border = 'all',
  borderWeight = 'thin',
  padding = 'none',
  columns = 1,
  columnGap = 'none',
  className,
  classNames,
  ...props
}, ref) => {
  return (
    <section
      ref={ref}
      className={cn(
        'cc-compact-section',
        `cc-compact-section--border-${border}`,
        `cc-compact-section--border-weight-${borderWeight}`,
        `cc-compact-section--padding-${padding}`,
        className,
        classNames?.section
      )}
      {...props}
    >
      {title && (
        <header
          className={cn(
            'cc-compact-section__header',
            `cc-compact-section__header--title-${titleColor}`,
            classNames?.header
          )}
        >
          <span className={cn('cc-compact-section__title-text', classNames?.titleText)}>{title}</span>
          {hasAsterisk && <span className={cn('cc-compact-section__asterisk', classNames?.asterisk)}>*</span>}
        </header>
      )}
      <div
        className={cn(
          'cc-compact-section__content',
          `cc-compact-section__content--columns-${columns}`,
          `cc-compact-section__content--column-gap-${columnGap}`,
          classNames?.content
        )}
      >
        {children}
      </div>
    </section>
  );
});

CompactSection.displayName = 'CompactSection';
