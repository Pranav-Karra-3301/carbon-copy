'use client';

import React, { useState, forwardRef, ComponentPropsWithoutRef } from 'react';
import { cn } from '../../utils';

export interface FormSectionClassNames {
  section?: string;
  header?: string;
  headerContent?: string;
  sectionNumber?: string;
  title?: string;
  titleSuffix?: string;
  collapseIcon?: string;
  description?: string;
  content?: string;
}

export interface FormSectionProps extends Omit<ComponentPropsWithoutRef<'section'>, 'title' | 'children'> {
  title?: React.ReactNode;
  children: React.ReactNode;
  sectionNumber?: string | number;
  /** Title suffix like * or # */
  titleSuffix?: string;
  headerVariant?: 'primary' | 'secondary' | 'dark' | 'navy' | 'outlined' | 'none';
  background?: 'teal' | 'paper' | 'none';
  bordered?: boolean | 'top' | 'bottom' | 'sides' | 'none';
  /** Border weight */
  borderWeight?: 'thin' | 'medium';
  collapsible?: boolean;
  defaultCollapsed?: boolean;
  padding?: 'none' | 'xs' | 'sm' | 'md' | 'lg';
  /** Content padding specifically */
  contentPadding?: 'none' | 'xs' | 'sm' | 'md';
  description?: React.ReactNode;
  /** Whether to attach to adjacent sections (no margin) */
  attached?: boolean;
  classNames?: FormSectionClassNames;
}

export const FormSection = forwardRef<HTMLElement, FormSectionProps>(({
  title,
  children,
  sectionNumber,
  titleSuffix,
  headerVariant = 'primary',
  background = 'teal',
  bordered = true,
  borderWeight = 'thin',
  collapsible = false,
  defaultCollapsed = false,
  padding = 'md',
  contentPadding,
  description,
  attached = false,
  className,
  classNames,
  id,
  ...props
}, ref) => {
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);

  const handleToggle = () => {
    if (collapsible) {
      setIsCollapsed(!isCollapsed);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (collapsible && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      setIsCollapsed(!isCollapsed);
    }
  };

  const getBorderClass = () => {
    if (bordered === true) return 'cc-form-section--bordered';
    if (bordered === 'top') return 'cc-form-section--bordered-top';
    if (bordered === 'bottom') return 'cc-form-section--bordered-bottom';
    if (bordered === 'sides') return 'cc-form-section--bordered-sides';
    return '';
  };

  return (
    <section
      ref={ref}
      id={id}
      className={cn(
        'cc-form-section',
        `cc-form-section--bg-${background}`,
        `cc-form-section--padding-${padding}`,
        `cc-form-section--border-weight-${borderWeight}`,
        getBorderClass(),
        attached && 'cc-form-section--attached',
        className,
        classNames?.section
      )}
      {...props}
    >
      {title && headerVariant !== 'none' && (
        <header
          className={cn(
            'cc-form-section__header',
            `cc-form-section__header--${headerVariant}`,
            classNames?.header
          )}
          onClick={handleToggle}
          onKeyDown={handleKeyDown}
          role={collapsible ? 'button' : undefined}
          aria-expanded={collapsible ? !isCollapsed : undefined}
          tabIndex={collapsible ? 0 : undefined}
        >
          <span className={cn('cc-form-section__header-content', classNames?.headerContent)}>
            {sectionNumber !== undefined && (
              <span className={cn('cc-form-section__section-number', classNames?.sectionNumber)}>{sectionNumber}.</span>
            )}
            <span className={cn('cc-form-section__title', classNames?.title)}>{title}</span>
            {titleSuffix && <span className={cn('cc-form-section__title-suffix', classNames?.titleSuffix)}>{titleSuffix}</span>}
          </span>
          {collapsible && (
            <span
              className={cn(
                'cc-form-section__collapse-icon',
                isCollapsed && 'cc-form-section__collapse-icon--collapsed',
                classNames?.collapseIcon
              )}
              aria-hidden="true"
            >
              ▼
            </span>
          )}
        </header>
      )}
      {description && <div className={cn('cc-form-section__description', classNames?.description)}>{description}</div>}
      <div
        className={cn(
          'cc-form-section__content',
          isCollapsed && 'cc-form-section__content--hidden',
          contentPadding && `cc-form-section__content--padding-${contentPadding}`,
          classNames?.content
        )}
        aria-hidden={isCollapsed}
      >
        {children}
      </div>
    </section>
  );
});

FormSection.displayName = 'FormSection';
