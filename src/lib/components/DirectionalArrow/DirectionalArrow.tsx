import React, { forwardRef, ComponentPropsWithoutRef } from 'react';
import { cn } from '../../utils';

export interface DirectionalArrowClassNames {
  arrow?: string;
}

export interface DirectionalArrowProps extends Omit<ComponentPropsWithoutRef<'svg'>, 'children'> {
  direction?: 'left' | 'right' | 'up' | 'down';
  size?: 'sm' | 'md' | 'lg';
  classNames?: DirectionalArrowClassNames;
}

export const DirectionalArrow = forwardRef<SVGSVGElement, DirectionalArrowProps>(({
  direction = 'right',
  size = 'md',
  className,
  classNames,
  'aria-label': ariaLabel = `Arrow pointing ${direction}`,
  ...props
}, ref) => {
  const getPath = () => {
    switch (direction) {
      case 'right':
        return 'M 0 0 L 8 4 L 0 8 Z';
      case 'left':
        return 'M 8 0 L 0 4 L 8 8 Z';
      case 'up':
        return 'M 0 8 L 4 0 L 8 8 Z';
      case 'down':
        return 'M 0 0 L 4 8 L 8 0 Z';
      default:
        return 'M 0 0 L 8 4 L 0 8 Z';
    }
  };

  const getViewBox = () => {
    return '0 0 8 8';
  };

  return (
    <svg
      ref={ref}
      className={cn(
        'cc-directional-arrow',
        `cc-directional-arrow--${direction}`,
        `cc-directional-arrow--${size}`,
        className,
        classNames?.arrow
      )}
      viewBox={getViewBox()}
      aria-label={ariaLabel}
      role="img"
      {...props}
    >
      <path d={getPath()} fill="currentColor" />
    </svg>
  );
});

DirectionalArrow.displayName = 'DirectionalArrow';
