import { useUserStore } from '@/app/store';
import { UserForm } from '@/features/forms/form';
import type {
  FormErrors,
  UncontrolledFormProps,
} from '@/features/forms/uncontrolled-form/model/types';
import type { FormSchema } from '@/shared/model/forms/types';
import { pictureBase64 } from '@/shared/model/forms/utils/pictureToBase64';
import { formSchema } from '@/shared/model/forms/validation';
import { forwardRef, useRef, useState, type FormEvent } from 'react';

export const UncontrolledForm = forwardRef<
  HTMLFormElement,
  UncontrolledFormProps
>(({ onSuccess }, ref) => {
  const { addUser } = useUserStore();
  const [errors, setErrors] = useState<FormErrors>({});

  const refs = {
    name: useRef<HTMLInputElement>(null),
    age: useRef<HTMLInputElement>(null),
    email: useRef<HTMLInputElement>(null),
    password: useRef<HTMLInputElement>(null),
    confirmPassword: useRef<HTMLInputElement>(null),
    gender: useRef<HTMLSelectElement>(null),
    country: useRef<HTMLSelectElement>(null),
    picture: useRef<HTMLInputElement>(null),
    terms: useRef<HTMLInputElement>(null),
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();

    const formData = {
      name: refs.name.current?.value || '',
      age: Number(refs.age.current?.value),
      email: refs.email.current?.value || '',
      password: refs.password.current?.value || '',
      confirmPassword: refs.confirmPassword.current?.value || '',
      gender: refs.gender.current?.value || '',
      country: refs.country.current?.value || '',
      picture: refs.picture.current?.files || '',
      terms: refs.terms.current?.checked || false,
    };

    const validation = formSchema.safeParse(formData);

    if (validation.success) {
      setErrors({});
      pictureBase64(addUser, validation.data, 'uncontrolled');
      onSuccess();
    } else {
      const newErrors: FormErrors = {};

      validation.error.issues.forEach((issue) => {
        const key = issue.path[0] as keyof FormSchema;
        newErrors[key] = { message: issue.message };
      });

      setErrors(newErrors);
    }
  };

  return <UserForm ref={ref} onSubmit={onSubmit} errors={errors} refs={refs} />;
});

UncontrolledForm.displayName = 'UncontrolledForm';
