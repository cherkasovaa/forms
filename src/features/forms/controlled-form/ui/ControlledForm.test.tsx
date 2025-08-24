import { ControlledForm } from '@/features/forms/controlled-form/ui/ControlledForm';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, test, vi } from 'vitest';

describe('ControlledForm', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('disables submit button if form is invalid', () => {
    render(<ControlledForm onSuccess={vi.fn()} />);

    const submit = screen.getByRole('button', { name: /submit/i });
    expect(submit).toBeDisabled();
  });

  test('renders error messages from validation', async () => {
    render(<ControlledForm onSuccess={vi.fn()} />);
    fireEvent.change(screen.getByLabelText(/user name/i), {
      target: { value: 'alina' },
    });
    fireEvent.submit(screen.getByRole('form'));
    const submit = screen.getByRole('button', { name: /submit/i });

    await waitFor(() =>
      expect(
        screen.getByText(/first letter must be uppercase/i)
      ).toBeInTheDocument()
    );
    expect(submit).toBeDisabled();
  });
});
