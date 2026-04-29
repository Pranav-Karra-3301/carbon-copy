import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Input } from '../components/Input';

describe('Input', () => {
  it('renders with default props', () => {
    render(<Input placeholder="Enter text" />);
    expect(screen.getByPlaceholderText('Enter text')).toBeInTheDocument();
  });

  it('applies variant classes', () => {
    const { container } = render(<Input variant="underline" />);
    expect(container.querySelector('.cc-input')).toHaveClass('cc-input--variant-underline');
  });

  it('applies size classes', () => {
    const { container } = render(<Input size="lg" />);
    expect(container.querySelector('.cc-input')).toHaveClass('cc-input--size-lg');
  });

  it('handles value changes', () => {
    const handleChange = vi.fn();
    render(<Input onChange={handleChange} />);

    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'test' } });
    expect(handleChange).toHaveBeenCalled();
  });

  it('shows error state', () => {
    const { container } = render(<Input error />);
    expect(container.querySelector('.cc-input')).toHaveClass('cc-input--error');
  });

  it('can be disabled', () => {
    render(<Input disabled />);
    expect(screen.getByRole('textbox')).toBeDisabled();
  });

  it('renders left and right icons', () => {
    const { container } = render(
      <Input
        iconLeft={<span data-testid="left">←</span>}
        iconRight={<span data-testid="right">→</span>}
      />
    );

    expect(screen.getByTestId('left')).toBeInTheDocument();
    expect(screen.getByTestId('right')).toBeInTheDocument();
    expect(container.querySelector('.cc-input')).toHaveClass('cc-input--has-icon-left');
    expect(container.querySelector('.cc-input')).toHaveClass('cc-input--has-icon-right');
  });

  it('applies fullWidth class', () => {
    const { container } = render(<Input fullWidth />);
    expect(container.querySelector('.cc-input')).toHaveClass('cc-input--full-width');
  });

  it('supports custom classNames', () => {
    const { container } = render(
      <Input classNames={{ root: 'custom-root', input: 'custom-input' }} />
    );
    expect(container.querySelector('.cc-input')).toHaveClass('custom-root');
    expect(container.querySelector('.cc-input__field')).toHaveClass('custom-input');
  });
});
