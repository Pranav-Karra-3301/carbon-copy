import React, { forwardRef, ComponentPropsWithoutRef } from 'react';
import { cn } from '../../utils';

export interface PatternedFieldClassNames {
  field?: string;
  patternOverlay?: string;
  content?: string;
  mainText?: string;
  asterisk?: string;
  value?: string;
  placeholder?: string;
  subText?: string;
}

export interface PatternedFieldProps extends ComponentPropsWithoutRef<'div'> {
  children?: React.ReactNode;
  value?: string | number;
  placeholder?: string;
  subText?: string | React.ReactNode;
  subTextColor?: 'default' | 'red';
  showAsterisk?: boolean;
  readOnly?: boolean;
  align?: 'left' | 'center' | 'right';
  size?: 'sm' | 'md' | 'lg';
  classNames?: PatternedFieldClassNames;
}

export const PatternedField = forwardRef<HTMLDivElement, PatternedFieldProps>(({
  children,
  value,
  placeholder,
  subText,
  subTextColor = 'default',
  showAsterisk = false,
  readOnly = false,
  align = 'left',
  size = 'md',
  className,
  classNames,
  ...props
}, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        'cc-patterned-field',
        `cc-patterned-field--${size}`,
        `cc-patterned-field--align-${align}`,
        readOnly && 'cc-patterned-field--read-only',
        className,
        classNames?.field
      )}
      {...props}
    >
      <div className={cn('cc-patterned-field__pattern-overlay', classNames?.patternOverlay)} aria-hidden="true" />
      <div className={cn('cc-patterned-field__content', classNames?.content)}>
        {children ? (
          children
        ) : (
          <>
            {value !== undefined && value !== '' ? (
              <div className={cn('cc-patterned-field__main-text', classNames?.mainText)}>
                {showAsterisk && <span className={cn('cc-patterned-field__asterisk', classNames?.asterisk)}>*</span>}
                <span className={cn('cc-patterned-field__value', classNames?.value)}>{value}</span>
              </div>
            ) : placeholder ? (
              <span className={cn('cc-patterned-field__placeholder', classNames?.placeholder)}>{placeholder}</span>
            ) : null}
            {subText && (
              <div className={cn(
                'cc-patterned-field__sub-text',
                `cc-patterned-field__sub-text--${subTextColor}`,
                classNames?.subText
              )}>
                {subText}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
});

PatternedField.displayName = 'PatternedField';
