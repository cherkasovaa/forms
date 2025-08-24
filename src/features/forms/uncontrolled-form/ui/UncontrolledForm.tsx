import { useUserStore } from '@/app/store';
import type {
  FormErrors,
  UncontrolledFormProps,
} from '@/features/forms/uncontrolled-form/model/types';
import { COUNTRIES } from '@/shared/model/forms/constants';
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

  const nameRef = useRef<HTMLInputElement>(null);
  const ageRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const confirmPasswordRef = useRef<HTMLInputElement>(null);
  const genderRef = useRef<HTMLSelectElement>(null);
  const countryRef = useRef<HTMLSelectElement>(null);
  const pictureRef = useRef<HTMLInputElement>(null);
  const termsRef = useRef<HTMLInputElement>(null);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();

    const formData = {
      name: nameRef.current?.value || '',
      age: Number(ageRef.current?.value),
      email: emailRef.current?.value || '',
      password: passwordRef.current?.value || '',
      confirmPassword: confirmPasswordRef.current?.value || '',
      gender: genderRef.current?.value || '',
      country: countryRef.current?.value || '',
      picture: pictureRef.current?.files || '',
      terms: termsRef.current?.checked || false,
    };

    const validation = formSchema.safeParse(formData);

    if (validation.success) {
      setErrors({});
      pictureBase64(addUser, validation.data, 'uncontrolled');
      onSuccess();
    } else {
      const errors: FormErrors = {};

      validation.error.issues.forEach((issue) => {
        const key = issue.path[0] as keyof FormSchema;
        errors[key] = issue.message;

        setErrors(errors);
      });
    }
  };

  return (
    <form ref={ref} onSubmit={onSubmit}>
      <fieldset>
        <div className="form-group">
          <label htmlFor="name">User Name</label>
          <input id="name" ref={nameRef} placeholder="Vladimir" />
          {errors.name && (
            <span role="alert" className="error">
              {errors.name}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="age">User Age</label>
          <input id="age" type="number" ref={ageRef} placeholder="33" />
          {errors.age && (
            <span role="alert" className="error">
              {errors.age}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            ref={emailRef}
            placeholder="user@gmail.com"
          />
          {errors.email && (
            <span role="alert" className="error">
              {errors.email}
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
            ref={passwordRef}
            aria-label="Enter a password"
          />
          {errors.password && (
            <span role="alert" className="error">
              {errors.password}
            </span>
          )}
        </div>
        <div className="form-group">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            type="password"
            ref={confirmPasswordRef}
          />
          {errors.confirmPassword && (
            <span role="alert" className="error">
              {errors.confirmPassword}
            </span>
          )}
        </div>
      </fieldset>

      <fieldset>
        <div className="form-group">
          <label htmlFor="gender">Gender</label>
          <select id="gender" ref={genderRef} aria-label="Select a gender">
            <option value="">Select gender</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
          </select>
          {errors.gender && (
            <span role="alert" className="error">
              {errors.gender}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="country">Country</label>
          <select id="country" ref={countryRef} aria-label="Select a country">
            <option value="">Select country</option>
            {COUNTRIES.map((c) => (
              <option key={c} value={c}>
                {c.charAt(0).toUpperCase() + c.slice(1)}
              </option>
            ))}
          </select>
          {errors.country && (
            <span role="alert" className="error">
              {errors.country}
            </span>
          )}
        </div>
      </fieldset>

      <div className="form-group">
        <label htmlFor="picture">Upload Picture</label>
        <input
          id="picture"
          type="file"
          ref={pictureRef}
          accept="image/png,image/jpeg"
        />
        {errors.picture && (
          <span role="alert" className="error">
            {errors.picture}
          </span>
        )}
      </div>

      <div className="checkbox-wrapper">
        <input id="terms" type="checkbox" ref={termsRef} />
        <label htmlFor="terms">I accept Terms & Conditions</label>
      </div>
      {errors.terms && (
        <span role="alert" className="error">
          {errors.terms}
        </span>
      )}

      <button className="submit-btn" type="submit">
        Submit
      </button>
    </form>
  );
});

UncontrolledForm.displayName = 'UncontrolledForm';
