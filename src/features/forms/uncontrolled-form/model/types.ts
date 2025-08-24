import type { FormSchema } from '@/shared/model/forms/types';

export interface UncontrolledFormProps {
  onSuccess: () => void;
}

export type FormErrors = Partial<
  Record<keyof FormSchema, { message?: string }>
>;
