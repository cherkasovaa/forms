import type { formSchema } from '@/features/forms/controlled-form/model/validation';
import * as z from 'zod';

export type FormSchema = z.infer<typeof formSchema>;
