'use client';

import React, { forwardRef, ComponentPropsWithoutRef } from 'react';
import { cn } from '../../utils';

export interface SectionTitleClassNames {
  title?: string;
  text?: string;
  suffix?: string;
}

export interface SectionTitleProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  children: React.ReactNode;
  /** Hashtag/asterisk suffix */
  suffix?: '#' | '*' | '';
  /** Color variant */
  color?: 'red' | 'navy' | 'default';
  /** Size variant */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** Border configuration */
  border?: 'none' | 'top' | 'bottom' | 'both' | 'all';
  /** Inline with other content */
  inline?: boolean;
  classNames?: SectionTitleClassNames;
}

export const SectionTitle = forwardRef<HTMLDivElement, SectionTitleProps>(({
  children,
  suffix = '',
  color = 'navy',
  size = 'sm',
  border = 'bottom',
  inline = false,
  className,
  classNames,
  ...props
}, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        'cc-section-title',
        `cc-section-title--color-${color}`,
        `cc-section-title--size-${size}`,
        `cc-section-title--border-${border}`,
        inline && 'cc-section-title--inline',
        className,
        classNames?.title
      )}
      {...props}
    >
      <span className={cn('cc-section-title__text', classNames?.text)}>{children}</span>
      {suffix && <span className={cn('cc-section-title__suffix', classNames?.suffix)}>{suffix}</span>}
    </div>
  );
});

SectionTitle.displayName = 'SectionTitle';
