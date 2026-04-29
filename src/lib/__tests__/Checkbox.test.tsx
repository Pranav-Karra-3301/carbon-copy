import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Checkbox } from '../components/Checkbox';

describe('Checkbox', () => {
  it('renders with label', () => {
    render(<Checkbox label="Accept terms" />);
    expect(screen.getByLabelText('Accept terms')).toBeInTheDocument();
  });

  it('renders without label', () => {
    render(<Checkbox aria-label="Checkbox without label" />);
    expect(screen.getByRole('checkbox')).toBeInTheDocument();
  });

  it('handles controlled checked state', () => {
    const handleChange = vi.fn();
    render(<Checkbox checked={false} onChange={handleChange} label="Test" />);

    fireEvent.click(screen.getByRole('checkbox'));
    expect(handleChange).toHaveBeenCalledWith(true, expect.any(Object));
  });

  it('handles uncontrolled mode with defaultChecked', () => {
    render(<Checkbox defaultChecked label="Uncontrolled" />);
    expect(screen.getByRole('checkbox')).toBeChecked();
  });

  it('applies size classes', () => {
    const { container } = render(<Checkbox size="lg" label="Large" />);
    expect(container.querySelector('.cc-checkbox')).toHaveClass('cc-checkbox--size-lg');
  });

  it('applies disabled state', () => {
    render(<Checkbox disabled label="Disabled" />);
    expect(screen.getByRole('checkbox')).toBeDisabled();
  });

  it('supports custom classNames for slots', () => {
    const { container } = render(
      <Checkbox
        label="Custom"
        classNames={{ root: 'custom-root', box: 'custom-box' }}
      />
    );
    expect(container.querySelector('.cc-checkbox')).toHaveClass('custom-root');
    expect(container.querySelector('.cc-checkbox__box')).toHaveClass('custom-box');
  });

  it('supports different mark styles', () => {
    const { container, rerender } = render(<Checkbox markStyle="x" label="X" />);
    expect(container.querySelector('line')).toBeInTheDocument();

    rerender(<Checkbox markStyle="check" label="Check" />);
    expect(container.querySelector('polyline')).toBeInTheDocument();

    rerender(<Checkbox markStyle="fill" label="Fill" />);
    expect(container.querySelector('rect')).toBeInTheDocument();
  });

  it('supports label position', () => {
    const { container } = render(<Checkbox labelPosition="left" label="Left" />);
    expect(container.querySelector('.cc-checkbox')).toHaveClass('cc-checkbox--label-left');
  });
});
