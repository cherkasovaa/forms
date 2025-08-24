import { render } from '@testing-library/react';

import App from '@/App';
import { describe, expect, test } from 'vitest';
import { useUserStore } from './index';

describe('UserStore', () => {
  test('should render with initial state', async () => {
    render(<App />);

    expect(useUserStore.getState().users).toHaveLength(0);
  });

  test('should add user by success form submit', () => {
    const { addUser } = useUserStore.getState();

    expect(useUserStore.getState().users).toHaveLength(0);

    addUser({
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
    });

    expect(useUserStore.getState().users).toHaveLength(1);
  });
});
