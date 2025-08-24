import type { User } from '@/app/store';
import type { FormSchema } from '@/shared/model/forms/types';

export const pictureBase64 = (
  hook: (state: User) => void,
  data: FormSchema
) => {
  let pictureBase64 = '';
  const file = data.picture[0];
  const reader = new FileReader();

  reader.onloadend = () => {
    pictureBase64 = reader.result as string;
    hook({ ...data, picture: pictureBase64, source: 'controlled' });
  };

  reader.readAsDataURL(file);
};
