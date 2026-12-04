import type { TargetedSubmitEvent } from 'preact';
import './SignupForm.css';

type SignupData = {
  fullname: string;
  email: string;
  password: string;
};

const readField = (data: FormData, name: keyof SignupData): string => {
  const value = data.get(name);
  return typeof value === 'string' ? value : '';
};

const toSignupData = (form: HTMLFormElement): SignupData => {
  const data = new FormData(form);
  return {
    fullname: readField(data, 'fullname'),
    email: readField(data, 'email'),
    password: readField(data, 'password'),
  };
};

const handleSubmit = (event: TargetedSubmitEvent<HTMLFormElement>) => {
  event.preventDefault();
  console.log('signup submitted', toSignupData(event.currentTarget));
};

export function SignupForm() {
  return (
    <form class="signup-form stack" onSubmit={handleSubmit}>
      <label class="signup-form__field stack">
        <span class="signup-form__label">Full name</span>
        <input class="signup-form__input" name="fullname" autocomplete="name" required />
      </label>
      <label class="signup-form__field stack">
        <span class="signup-form__label">Email</span>
        <input class="signup-form__input" name="email" type="email" autocomplete="email" required />
      </label>
      <label class="signup-form__field stack">
        <span class="signup-form__label">Password</span>
        <input
          class="signup-form__input"
          name="password"
          type="password"
          autocomplete="new-password"
          minLength={8}
          required
        />
      </label>
      <button class="signup-form__submit" type="submit">
        Sign up
      </button>
    </form>
  );
}
