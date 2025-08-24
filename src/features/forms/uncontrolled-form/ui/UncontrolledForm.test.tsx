import { UncontrolledForm } from '@/features/forms/uncontrolled-form/ui/UncontrolledForm';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';

describe('UncontrolledForm', () => {
  test('submit button should not be disabled', () => {
    render(<UncontrolledForm onSuccess={vi.fn()} />);

    const submit = screen.getByRole('button', { name: /submit/i });
    expect(submit).not.toBeDisabled();
  });

  test('should shows validation errors when submitting empty form', async () => {
    render(<UncontrolledForm onSuccess={vi.fn()} />);
    fireEvent.submit(screen.getByRole('form'));

    await waitFor(() => {
      const alerts = screen.getAllByRole('alert');
      expect(alerts.length).toBeGreaterThan(0);
    });
  });

  test('renders error messages from validation', async () => {
    render(<UncontrolledForm onSuccess={vi.fn()} />);
    fireEvent.change(screen.getByLabelText(/user name/i), {
      target: { value: 'alina' },
    });
    fireEvent.submit(screen.getByRole('form'));

    await waitFor(() =>
      expect(
        screen.getByText(/first letter must be uppercase/i)
      ).toBeInTheDocument()
    );
  });
});
