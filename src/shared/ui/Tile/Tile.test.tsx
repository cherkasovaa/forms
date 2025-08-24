import type { User } from '@/app/store';
import { Tile } from '@/shared/ui/Tile/Tile';
import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';

describe('Tile', () => {
  const mockUser: User = {
    name: 'Alina',
    age: 33,
    email: 'alina@mail.ru',
    password: 'Qwerty!1',
    confirmPassword: 'Qwerty!1',
    gender: 'female',
    country: 'Poland',
    picture: 'data:image/png;base64',
    terms: true,
    source: 'controlled',
  };

  test('should not render an image if user.picture is empty', () => {
    render(<Tile user={{ ...mockUser, picture: '' }} isLast={true} />);

    const picture = screen.queryByAltText(/alina/i);

    expect(picture).not.toBeInTheDocument();
  });

  test('should render an image if user.picture is provided', () => {
    render(<Tile user={mockUser} isLast={true} />);

    const picture = screen.queryByAltText(/alina/i);

    expect(picture).toBeInTheDocument();
  });

  test('applies the "last" class when isLast is true', () => {
    render(<Tile user={mockUser} isLast={true} />);

    const tile = screen
      .getByRole('heading', { name: /alina/i })
      .closest('.tile');

    expect(tile).toHaveClass('last');
  });

  test('should not apply the "last" class when isLast is false', () => {
    render(<Tile user={mockUser} isLast={false} />);

    const tile = screen
      .getByRole('heading', { name: /alina/i })
      .closest('.tile');

    expect(tile).not.toHaveClass('last');
  });
});
