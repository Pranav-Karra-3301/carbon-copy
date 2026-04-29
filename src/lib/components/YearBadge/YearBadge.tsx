import React, { forwardRef, ComponentPropsWithoutRef } from 'react';
import { cn } from '../../utils';

export interface YearBadgeClassNames {
  badge?: string;
  preliminary?: string;
  year?: string;
  subtitle?: string;
}

export interface YearBadgeProps extends ComponentPropsWithoutRef<'div'> {
  year: string | number;
  preliminary?: boolean;
  subtitle?: string;
  variant?: 'dark' | 'light';
  classNames?: YearBadgeClassNames;
}

export const YearBadge = forwardRef<HTMLDivElement, YearBadgeProps>(({
  year,
  preliminary = true,
  subtitle,
  variant = 'dark',
  className,
  classNames,
  ...props
}, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        'cc-year-badge',
        `cc-year-badge--${variant}`,
        className,
        classNames?.badge
      )}
      {...props}
    >
      {preliminary && (
        <span className={cn('cc-year-badge__preliminary', classNames?.preliminary)}>PRELIMINARY</span>
      )}
      <span className={cn('cc-year-badge__year', classNames?.year)}>{year}</span>
      {subtitle && (
        <span className={cn('cc-year-badge__subtitle', classNames?.subtitle)}>{subtitle}</span>
      )}
    </div>
  );
});

YearBadge.displayName = 'YearBadge';
