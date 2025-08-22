import { COUNTRIES } from '@/features/forms/controlled-form/model/constants';
import type { FormSchema } from '@/features/forms/controlled-form/model/types';
import { formSchema } from '@/features/forms/controlled-form/model/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, type SubmitHandler } from 'react-hook-form';

export const ControlledForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(formSchema),
    mode: 'onChange',
    reValidateMode: 'onChange',
  });

  const onSubmit: SubmitHandler<FormSchema> = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <fieldset>
        <div className="form-group">
          <label htmlFor="name">User Name</label>
          <input id="name" {...register('name')} placeholder="Vladimir" />
          {errors.name && <span className="error">{errors.name.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="age">User Age</label>
          <input id="age" {...register('age')} placeholder="33" />
          {errors.age && <span className="error">{errors.age.message}</span>}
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
            <span className="error">{errors.email.message}</span>
          )}
        </div>
      </fieldset>

      <fieldset>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" {...register('password')} />
          {errors.password && (
            <span className="error">{errors.password.message}</span>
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
            <span className="error">{errors.confirmPassword.message}</span>
          )}
        </div>
      </fieldset>

      <fieldset>
        <div className="form-group">
          <label htmlFor="gender">Gender</label>
          <select id="gender" {...register('gender')}>
            <option value="">Select gender</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
          </select>
          {errors.gender && (
            <span className="error">{errors.gender.message}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="country">Country</label>
          <select id="country" {...register('country')}>
            <option value="">Select country</option>
            {COUNTRIES.map((c) => (
              <option key={c} value={c}>
                {c.charAt(0).toUpperCase() + c.slice(1)}
              </option>
            ))}
          </select>
          {errors.country && (
            <span className="error">{errors.country.message}</span>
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
          <span className="error">{errors.picture.message}</span>
        )}
      </div>

      <div className="checkbox-wrapper">
        <input id="terms" type="checkbox" {...register('terms')} />
        <label htmlFor="terms">I accept Terms & Conditions</label>
      </div>
      {errors.terms && <span className="error">{errors.terms.message}</span>}

      <button className="submit-btn" type="submit" disabled={!isValid}>
        Submit
      </button>
    </form>
  );
};
