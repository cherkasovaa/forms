import { useUserStore } from '@/app/store';
import type { ControlledFormProps } from '@/features/forms/controlled-form/model/types';
import { COUNTRIES } from '@/shared/model/forms/constants';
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
      <form ref={ref} onSubmit={handleSubmit(onSubmit)}>
        <fieldset>
          <div className="form-group">
            <label htmlFor="name">User Name</label>
            <input id="name" {...register('name')} placeholder="Vladimir" />
            {errors.name && (
              <span role="alert" className="error">
                {errors.name.message}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="age">User Age</label>
            <input
              id="age"
              type="number"
              {...register('age', { valueAsNumber: true })}
              placeholder="33"
            />
            {errors.age && (
              <span role="alert" className="error">
                {errors.age.message}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              {...register('email')}
              placeholder="user@gmail.com"
            />
            {errors.email && (
              <span role="alert" className="error">
                {errors.email.message}
              </span>
            )}
          </div>
        </fieldset>

        <fieldset>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              {...register('password')}
              aria-label="Enter a password"
            />
            {errors.password && (
              <span role="alert" className="error">
                {errors.password.message}
              </span>
            )}
          </div>
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              type="password"
              {...register('confirmPassword')}
            />
            {errors.confirmPassword && (
              <span role="alert" className="error">
                {errors.confirmPassword.message}
              </span>
            )}
          </div>
        </fieldset>

        <fieldset>
          <div className="form-group">
            <label htmlFor="gender">Gender</label>
            <select
              id="gender"
              {...register('gender')}
              aria-label="Select a gender"
            >
              <option value="">Select gender</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
            </select>
            {errors.gender && (
              <span role="alert" className="error">
                {errors.gender.message}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="country">Country</label>
            <select
              id="country"
              {...register('country')}
              aria-label="Select a country"
            >
              <option value="">Select country</option>
              {COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c.charAt(0).toUpperCase() + c.slice(1)}
                </option>
              ))}
            </select>
            {errors.country && (
              <span role="alert" className="error">
                {errors.country.message}
              </span>
            )}
          </div>
        </fieldset>

        <div className="form-group">
          <label htmlFor="picture">Upload Picture</label>
          <input
            id="picture"
            type="file"
            {...register('picture')}
            accept="image/png,image/jpeg"
          />
          {errors.picture && (
            <span role="alert" className="error">
              {errors.picture.message}
            </span>
          )}
        </div>

        <div className="checkbox-wrapper">
          <input id="terms" type="checkbox" {...register('terms')} />
          <label htmlFor="terms">I accept Terms & Conditions</label>
        </div>
        {errors.terms && (
          <span role="alert" className="error">
            {errors.terms.message}
          </span>
        )}

        <button className="submit-btn" type="submit" disabled={!isValid}>
          Submit
        </button>
      </form>
    );
  }
);

ControlledForm.displayName = 'ControlledForm';
