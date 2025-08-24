import type { FormErrors } from '@/features/forms/uncontrolled-form/model/types';
import type { FormSchema } from '@/shared/model/forms/types';
import type { FormEvent, ForwardedRef, RefObject } from 'react';
import type { FieldErrors, UseFormRegister } from 'react-hook-form';

export interface UserFormProps {
  ref: ForwardedRef<HTMLFormElement>;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  errors: FieldErrors<FormSchema> | FormErrors;
  isValid?: boolean;
  register?: UseFormRegister<FormSchema>;
  refs?: {
    name: RefObject<HTMLInputElement | null>;
    age: RefObject<HTMLInputElement | null>;
    email: RefObject<HTMLInputElement | null>;
    password: RefObject<HTMLInputElement | null>;
    confirmPassword: RefObject<HTMLInputElement | null>;
    gender: RefObject<HTMLSelectElement | null>;
    country: RefObject<HTMLSelectElement | null>;
    picture: RefObject<HTMLInputElement | null>;
    terms: RefObject<HTMLInputElement | null>;
  };
}
