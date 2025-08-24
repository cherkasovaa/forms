import { UserForm } from '@/features/forms/form/ui/UserForm';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';

describe('UserForm', () => {
  test('should renders all elements', () => {
    render(
      <UserForm ref={null} onSubmit={vi.fn()} errors={{}} isValid={true} />
    );

    expect(screen.getByLabelText(/user name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/user age/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/confirm password/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/select a gender/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/select a country/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/upload picture/i)).toBeInTheDocument();
    expect(
      screen.getByLabelText(/i accept terms & conditions/i)
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument();
  });

  test('should shows error messages when errors are passed', () => {
    render(
      <UserForm
        ref={null}
        onSubmit={vi.fn()}
        isValid={false}
        errors={{
          name: { message: 'First letter must be uppercase' },
          age: { message: 'The age can not be negative or 0' },
          email: { message: 'Invalid email' },
          password: { message: 'The password should contain min 1 number' },
          confirmPassword: {
            message: 'The password should have min 8 length',
          },
          gender: { message: 'Select your gender' },
          country: { message: 'Select your country' },
          picture: { message: 'You should upload file' },
          terms: { message: 'You must accept T&C' },
        }}
      />
    );

    expect(
      screen.getByText(/first letter must be uppercase/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/the age can not be negative or 0/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/invalid email/i)).toBeInTheDocument();
    expect(
      screen.getByText(/the password should contain min 1 number/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/the password should have min 8 length/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/select your gender/i)).toBeInTheDocument();
    expect(screen.getByText(/select your country/i)).toBeInTheDocument();
    expect(screen.getByText(/you should upload file/i)).toBeInTheDocument();
    expect(screen.getByText(/you must accept t&c/i)).toBeInTheDocument();
  });

  test('submit button should be disabled when isValid equals false', () => {
    render(
      <UserForm ref={null} onSubmit={vi.fn()} errors={{}} isValid={false} />
    );

    const button = screen.getByRole('button', { name: /submit/i });
    expect(button).toBeDisabled();
  });

  test('submit button should not be disabled when isValid equals true', () => {
    render(
      <UserForm ref={null} onSubmit={vi.fn()} errors={{}} isValid={true} />
    );

    const button = screen.getByRole('button', { name: /submit/i });
    expect(button).not.toBeDisabled();
  });

  test('should call onSubmit when form is submitted', () => {
    const onSubmit = vi.fn((e) => e.preventDefault());
    render(
      <UserForm ref={null} onSubmit={onSubmit} errors={{}} isValid={true} />
    );

    fireEvent.submit(screen.getByRole('form'));
    expect(onSubmit).toHaveBeenCalled();
  });
});
