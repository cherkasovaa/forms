import App from '@/App';
import { useUserStore } from '@/app/store';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';

vi.mock('@/app/store');

const useUserStoreMocked = vi.mocked(useUserStore);

describe('App', () => {
  test('should gets all buttons', () => {
    useUserStoreMocked.mockReturnValue([]);

    render(<App />);

    const fButton = screen.getByRole('button', {
      name: /open controlled form/i,
    });
    const sButton = screen.getByRole('button', {
      name: /open uncontrolled form/i,
    });

    expect(fButton).toBeInTheDocument();
    expect(sButton).toBeInTheDocument();
  });

  test('should open controlled form modal on button click', () => {
    useUserStoreMocked.mockReturnValue([]);

    render(<App />);

    const fButton = screen.getByRole('button', {
      name: /open controlled form/i,
    });

    fireEvent.click(fButton);

    const form = screen.getByRole('form');

    expect(form).toBeInTheDocument();
  });

  test('should open uncontrolled form modal on button click', () => {
    useUserStoreMocked.mockReturnValue([]);

    render(<App />);
    const sButton = screen.getByRole('button', {
      name: /open uncontrolled form/i,
    });

    fireEvent.click(sButton);

    const form = screen.getByRole('form');
    expect(form).toBeInTheDocument();
  });

  test('should not render any tiles if the store is empty', () => {
    useUserStoreMocked.mockReturnValue([]);

    render(<App />);

    const tileHeading = screen.queryByRole('heading', { level: 3 });

    expect(tileHeading).not.toBeInTheDocument();
  });

  test('should render tiles if the store is not empty', () => {
    useUserStoreMocked.mockReturnValue([
      {
        name: 'Vladimir',
        age: 22,
        email: 'user@gmail.com',
        gender: 'male',
        country: 'Russia',
        terms: true,
      },
      {
        name: 'Alina',
        age: 33,
        email: 'alina@mail.ru',
        gender: 'female',
        country: 'Poland',
        terms: true,
      },
    ]);

    render(<App />);

    const fTile = screen.queryByRole('heading', { name: /vladimir/i });
    const sTile = screen.queryByRole('heading', { name: /alina/i });

    const tiles = screen.getAllByRole('heading', { level: 3 });
    expect(fTile).toBeInTheDocument();
    expect(sTile).toBeInTheDocument();
    expect(tiles).toHaveLength(2);
  });

  test('should close uncontrolled form modal on overlay click', () => {
    useUserStoreMocked.mockReturnValue([]);
    render(<App />);
    const button = screen.getByRole('button', {
      name: /open uncontrolled form/i,
    });

    fireEvent.click(button);
    expect(screen.getByRole('form')).toBeInTheDocument();

    const overlay = screen.getByTestId('modal-overlay');

    fireEvent.mouseDown(overlay);

    expect(screen.queryByRole('form')).not.toBeInTheDocument();
  });

  test('should close controlled form modal on overlay click', () => {
    useUserStoreMocked.mockReturnValue([]);
    render(<App />);
    const button = screen.getByRole('button', {
      name: /open controlled form/i,
    });

    fireEvent.click(button);
    expect(screen.getByRole('form')).toBeInTheDocument();

    const overlay = screen.getByTestId('modal-overlay');

    fireEvent.mouseDown(overlay);

    expect(screen.queryByRole('form')).not.toBeInTheDocument();
  });
});
