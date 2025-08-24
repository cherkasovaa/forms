import type { FormSchema } from '@/shared/model/forms/types';
import { pictureBase64 } from '@/shared/model/forms/utils/pictureToBase64';
import { describe, expect, test, vi } from 'vitest';

class MockFileReader {
  onloadend: (() => void) | null = null;
  result: string | ArrayBuffer | null = null;
  readAsDataURL = vi.fn().mockImplementation(() => {
    this.result = 'data:image/png;base64';
    if (this.onloadend) this.onloadend();
  });
}

vi.stubGlobal('FileReader', MockFileReader);

describe('pictureBase64', () => {
  test('should call hook with user data and base64 picture', () => {
    const hook = vi.fn();

    const file = new File(['hello'], 'hello.png', { type: 'image/png' });

    const data: FormSchema = {
      name: 'Alina',
      age: 33,
      email: 'alina@mail.ru',
      password: 'Qwerty!1',
      confirmPassword: 'Qwerty!1',
      gender: 'female',
      country: 'Poland',
      terms: true,
      picture: file as unknown as FileList,
    };

    pictureBase64(hook, data, 'controlled');

    expect(hook).toHaveBeenCalledTimes(1);
    expect(hook).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Alina',
        picture: 'data:image/png;base64',
        source: 'controlled',
      })
    );
  });
});
