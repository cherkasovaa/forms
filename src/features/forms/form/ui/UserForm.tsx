import type { UserFormProps } from '@/features/forms/form/model/types';
import { COUNTRIES } from '@/shared/model/forms/constants';
import { forwardRef } from 'react';

export const UserForm = forwardRef<HTMLFormElement, UserFormProps>(
  ({ onSubmit, errors, isValid = true, register, refs }, ref) => {
    return (
      <form ref={ref} onSubmit={onSubmit} role="form">
        <fieldset>
          <div className="form-group">
            <label htmlFor="name">User Name</label>
            <input
              id="name"
              {...(register ? register('name') : { ref: refs?.name })}
              placeholder="Vladimir"
            />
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
              {...(register
                ? register('age', { valueAsNumber: true })
                : { ref: refs?.age })}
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
              {...(register ? register('email') : { ref: refs?.email })}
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
              {...(register ? register('password') : { ref: refs?.password })}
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
              {...(register
                ? register('confirmPassword')
                : { ref: refs?.confirmPassword })}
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
              {...(register ? register('gender') : { ref: refs?.gender })}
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
              {...(register ? register('country') : { ref: refs?.country })}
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
            {...(register ? register('picture') : { ref: refs?.picture })}
            accept="image/png,image/jpeg"
          />
          {errors.picture && (
            <span role="alert" className="error">
              {errors.picture.message}
            </span>
          )}
        </div>

        <div className="checkbox-wrapper">
          <input
            id="terms"
            type="checkbox"
            {...(register ? register('terms') : { ref: refs?.terms })}
          />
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

UserForm.displayName = 'UserForm';
