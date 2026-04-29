import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Select } from '../components/Select';

const options = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
];

describe('Select', () => {
  it('renders with options', () => {
    render(<Select options={options} />);
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('renders placeholder option', () => {
    render(<Select options={options} placeholder="Select fruit" />);
    expect(screen.getByText('Select fruit')).toBeInTheDocument();
  });

  it('handles value changes', () => {
    const handleChange = vi.fn();
    render(<Select options={options} onChange={handleChange} />);

    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: 'banana' } });
    expect(handleChange).toHaveBeenCalled();
    expect((select as HTMLSelectElement).value).toBe('banana');
  });

  it('applies variant classes', () => {
    const { container } = render(<Select options={options} variant="minimal" />);
    expect(container.querySelector('.cc-select')).toHaveClass('cc-select--variant-minimal');
  });

  it('applies size classes', () => {
    const { container } = render(<Select options={options} size="lg" />);
    expect(container.querySelector('.cc-select')).toHaveClass('cc-select--size-lg');
  });

  it('can be disabled', () => {
    render(<Select options={options} disabled />);
    expect(screen.getByRole('combobox')).toBeDisabled();
  });

  it('shows error state', () => {
    const { container } = render(<Select options={options} error />);
    expect(container.querySelector('.cc-select')).toHaveClass('cc-select--error');
  });

  it('supports disabled options', () => {
    const optionsWithDisabled = [
      ...options,
      { value: 'disabled', label: 'Disabled', disabled: true },
    ];
    render(<Select options={optionsWithDisabled} />);
    expect(screen.getByText('Disabled').closest('option')).toBeDisabled();
  });

  it('supports custom classNames', () => {
    const { container } = render(
      <Select
        options={options}
        classNames={{ root: 'custom-root', select: 'custom-select' }}
      />
    );
    expect(container.querySelector('.cc-select')).toHaveClass('custom-root');
    expect(container.querySelector('.cc-select__field')).toHaveClass('custom-select');
  });
});
