import {
  ACCEPTED_IMAGE_TYPES,
  GENDER,
  MAX_FILE_SIZE,
  NON_EMPTY_MESSAGE,
} from '@/features/forms/controlled-form/model/constants';
import * as z from 'zod';

export const formSchema = z
  .object({
    name: z
      .string()
      .regex(/^[A-Z][a-zA-Z]*$/g, 'First letter must be uppercase'),
    age: z.coerce
      .number({ error: 'The age must be a number' })
      .min(1, 'The age can not be negative or 0'),
    email: z.email(),
    password: z
      .string()
      .min(8, 'The password should have min 8 length')
      .regex(/[0-9]/, 'The password should contain min 1 number')
      .regex(/[A-Z]/, 'The password should contain min 1 letter in uppercase')
      .regex(/[a-z]/, 'The password should contain min 1 letter in lowercase')
      .regex(
        /[^A-Za-z0-9]/,
        'The password should contain min 1 special character'
      ),
    confirmPassword: z
      .string()
      .min(8, 'The password should have min 8 length')
      .regex(/[0-9]/, 'The password should contain min 1 number')
      .regex(/[A-Z]/, 'The password should contain min 1 letter in uppercase')
      .regex(/[a-z]/, 'The password should contain min 1 letter in lowercase')
      .regex(
        /[^A-Za-z0-9]/,
        'The password should contain min 1 special character'
      ),

    gender: z.enum(GENDER, 'Select your gender'),
    terms: z.literal(true, NON_EMPTY_MESSAGE),
    picture: z
      .instanceof(FileList)
      .refine((files) => files.length === 1, 'You should upload file')
      .refine((files) => files[0]?.size <= MAX_FILE_SIZE, 'Max size 500kb')
      .refine(
        (files) => ACCEPTED_IMAGE_TYPES.includes(files[0]?.type),
        'The file should be only .jpg, .jpeg and .png formats'
      ),
    country: z.string().min(1, 'Please, choose a country'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });
