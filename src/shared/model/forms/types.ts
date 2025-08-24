import type { formSchema } from '@/shared/model/forms/validation';
import * as z from 'zod';

export type FormSchema = z.infer<typeof formSchema>;
