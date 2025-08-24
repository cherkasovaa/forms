import { useUserStore } from '@/app/store';
import type { ControlledFormProps } from '@/features/forms/controlled-form/model/types';
import { UserForm } from '@/features/forms/form';
import type { FormSchema } from '@/shared/model/forms/types';
import { pictureBase64 } from '@/shared/model/forms/utils/pictureToBase64';
import { formSchema } from '@/shared/model/forms/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { forwardRef } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';

export const ControlledForm = forwardRef<HTMLFormElement, ControlledFormProps>(
  ({ onSuccess }, ref) => {
    const {
      register,
      handleSubmit,
      formState: { errors, isValid },
    } = useForm<FormSchema>({
      resolver: zodResolver(formSchema),
      mode: 'onChange',
      reValidateMode: 'onChange',
    });
    const { addUser } = useUserStore();

    const onSubmit: SubmitHandler<FormSchema> = (data) => {
      pictureBase64(addUser, data, 'controlled');
      onSuccess();
    };

    return (
      <UserForm
        ref={ref}
        onSubmit={handleSubmit(onSubmit)}
        errors={errors}
        register={register}
        isValid={isValid}
      />
    );
  }
);

ControlledForm.displayName = 'ControlledForm';
