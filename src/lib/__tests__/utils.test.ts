import { describe, it, expect } from 'vitest';
import { cn, ccClass, bem, variant, mergeClasses } from '../utils';

describe('cn', () => {
  it('joins multiple class names', () => {
    expect(cn('a', 'b', 'c')).toBe('a b c');
  });

  it('filters falsy values', () => {
    expect(cn('a', false, null, undefined, '', 'b')).toBe('a b');
  });

  it('handles conditional classes', () => {
    const isActive = true;
    const isDisabled = false;
    expect(cn('btn', isActive && 'btn-active', isDisabled && 'btn-disabled')).toBe('btn btn-active');
  });

  it('handles object syntax', () => {
    expect(cn({ active: true, disabled: false })).toBe('active');
  });

  it('handles nested arrays', () => {
    expect(cn(['a', ['b', 'c']])).toBe('a b c');
  });

  it('handles mixed inputs', () => {
    expect(cn('a', ['b', { c: true, d: false }], 'e')).toBe('a b c e');
  });

  it('converts numbers to strings', () => {
    expect(cn('class', 123)).toBe('class 123');
  });
});

describe('ccClass', () => {
  it('adds cc- prefix if not present', () => {
    expect(ccClass('button')).toBe('cc-button');
  });

  it('does not double prefix', () => {
    expect(ccClass('cc-button')).toBe('cc-button');
  });
});

describe('bem', () => {
  it('creates block class', () => {
    expect(bem('button')).toBe('cc-button');
  });

  it('creates block__element class', () => {
    expect(bem('button', 'icon')).toBe('cc-button__icon');
  });

  it('creates block--modifier class', () => {
    expect(bem('button', null, 'primary')).toBe('cc-button--primary');
  });

  it('creates block__element--modifier class', () => {
    expect(bem('button', 'icon', 'large')).toBe('cc-button__icon--large');
  });
});

describe('variant', () => {
  it('creates variant class', () => {
    expect(variant('button', 'size', 'lg')).toBe('cc-button--size-lg');
  });

  it('handles different variant types', () => {
    expect(variant('input', 'variant', 'underline')).toBe('cc-input--variant-underline');
  });
});

describe('mergeClasses', () => {
  it('merges component and custom classes', () => {
    expect(mergeClasses('cc-button', 'custom-class')).toBe('cc-button custom-class');
  });

  it('returns component classes when no custom class', () => {
    expect(mergeClasses('cc-button', undefined)).toBe('cc-button');
  });
});
