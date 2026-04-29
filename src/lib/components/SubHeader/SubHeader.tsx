'use client';

import React, { forwardRef, ComponentPropsWithoutRef } from 'react';
import { cn } from '../../utils';

export interface SubHeaderClassNames {
  header?: string;
  text?: string;
  alsoSee?: string;
  includes?: string;
}

export interface SubHeaderProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  children: React.ReactNode;
  /** Include "Includes:" text after the header */
  hasIncludes?: boolean;
  /** Also see reference text */
  alsoSee?: string;
  /** Color variant */
  color?: 'default' | 'navy' | 'red';
  /** Size variant */
  size?: 'xs' | 'sm' | 'md';
  /** Border style */
  border?: 'none' | 'top' | 'bottom' | 'both';
  classNames?: SubHeaderClassNames;
}

export const SubHeader = forwardRef<HTMLDivElement, SubHeaderProps>(({
  children,
  hasIncludes = false,
  alsoSee,
  color = 'navy',
  size = 'sm',
  border = 'top',
  className,
  classNames,
  ...props
}, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        'cc-sub-header',
        `cc-sub-header--color-${color}`,
        `cc-sub-header--size-${size}`,
        `cc-sub-header--border-${border}`,
        className,
        classNames?.header
      )}
      {...props}
    >
      <span className={cn('cc-sub-header__text', classNames?.text)}>{children}</span>
      {alsoSee && (
        <span className={cn('cc-sub-header__also-see', classNames?.alsoSee)}>
          Also see {alsoSee}
        </span>
      )}
      {hasIncludes && <span className={cn('cc-sub-header__includes', classNames?.includes)}>Includes:</span>}
    </div>
  );
});

SubHeader.displayName = 'SubHeader';
