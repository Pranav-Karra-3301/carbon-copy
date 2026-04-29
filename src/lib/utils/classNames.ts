/**
 * ClassValue represents all possible values that can be passed to cn()
 */
export type ClassValue =
  | string
  | number
  | boolean
  | undefined
  | null
  | ClassValue[]
  | { [key: string]: boolean | undefined | null };

/**
 * Utility function to conditionally join class names.
 * Similar to clsx/classnames but lightweight.
 *
 * @example
 * ```tsx
 * cn('cc-btn', 'cc-btn-primary')
 * // => 'cc-btn cc-btn-primary'
 *
 * cn('cc-btn', isActive && 'cc-btn-active')
 * // => 'cc-btn cc-btn-active' (if isActive is true)
 *
 * cn({ 'cc-btn': true, 'cc-btn-disabled': isDisabled })
 * // => 'cc-btn cc-btn-disabled' (if isDisabled is true)
 * ```
 */
export function cn(...inputs: ClassValue[]): string {
  const classes: string[] = [];

  for (const input of inputs) {
    if (!input) continue;

    if (typeof input === 'string' || typeof input === 'number') {
      classes.push(String(input));
    } else if (Array.isArray(input)) {
      const inner = cn(...input);
      if (inner) classes.push(inner);
    } else if (typeof input === 'object') {
      for (const [key, value] of Object.entries(input)) {
        if (value) classes.push(key);
      }
    }
  }

  return classes.join(' ');
}

/**
 * Prefixes a class name with 'cc-' if not already prefixed.
 */
export function ccClass(name: string): string {
  return name.startsWith('cc-') ? name : `cc-${name}`;
}

/**
 * Creates a BEM-style class name with cc- prefix.
 *
 * @example
 * ```tsx
 * bem('button')
 * // => 'cc-button'
 *
 * bem('button', 'icon')
 * // => 'cc-button__icon'
 *
 * bem('button', null, 'primary')
 * // => 'cc-button--primary'
 *
 * bem('button', 'icon', 'large')
 * // => 'cc-button__icon--large'
 * ```
 */
export function bem(
  block: string,
  element?: string | null,
  modifier?: string | null
): string {
  let className = `cc-${block}`;
  if (element) className += `__${element}`;
  if (modifier) className += `--${modifier}`;
  return className;
}

/**
 * Creates a variant class for a component.
 *
 * @example
 * ```tsx
 * variant('button', 'size', 'lg')
 * // => 'cc-button--size-lg'
 *
 * variant('button', 'variant', 'primary')
 * // => 'cc-button--variant-primary'
 * ```
 */
export function variant(
  component: string,
  variantType: string,
  value: string
): string {
  return `cc-${component}--${variantType}-${value}`;
}

/**
 * Merges custom className with component classes.
 */
export function mergeClasses(
  componentClasses: string,
  customClassName?: string
): string {
  return customClassName ? `${componentClasses} ${customClassName}` : componentClasses;
}
