import React, { forwardRef, ComponentPropsWithoutRef } from 'react';
import { cn } from '../../utils';

export interface SectionHeaderClassNames {
  header?: string;
  content?: string;
  sectionNumber?: string;
  icon?: string;
  text?: string;
  rightContent?: string;
}

export interface SectionHeaderProps extends Omit<ComponentPropsWithoutRef<'h2'>, 'children'> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'dark' | 'navy' | 'outlined';
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div';
  align?: 'left' | 'center' | 'right';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  sectionNumber?: string | number;
  rightContent?: React.ReactNode;
  fullWidth?: boolean;
  classNames?: SectionHeaderClassNames;
}

export const SectionHeader = forwardRef<HTMLHeadingElement, SectionHeaderProps>(({
  children,
  variant = 'primary',
  as: Component = 'h2',
  align = 'left',
  size = 'md',
  icon,
  sectionNumber,
  rightContent,
  fullWidth = false,
  className,
  classNames,
  ...props
}, ref) => {
  return (
    <Component
      ref={ref as React.Ref<HTMLHeadingElement>}
      className={cn(
        'cc-section-header',
        `cc-section-header--${variant}`,
        `cc-section-header--${size}`,
        `cc-section-header--align-${align}`,
        fullWidth && 'cc-section-header--full-width',
        className,
        classNames?.header
      )}
      {...props}
    >
      <span className={cn('cc-section-header__content', classNames?.content)}>
        {sectionNumber !== undefined && (
          <span className={cn('cc-section-header__section-number', classNames?.sectionNumber)}>{sectionNumber}.</span>
        )}
        {icon && <span className={cn('cc-section-header__icon', classNames?.icon)}>{icon}</span>}
        <span className={cn('cc-section-header__text', classNames?.text)}>{children}</span>
      </span>
      {rightContent && (
        <span className={cn('cc-section-header__right-content', classNames?.rightContent)}>{rightContent}</span>
      )}
    </Component>
  );
});

SectionHeader.displayName = 'SectionHeader';
