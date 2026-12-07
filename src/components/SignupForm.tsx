import type { TargetedSubmitEvent } from 'preact';
import type { Messages } from '../i18n';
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

// Only this island's slice of the catalog is serialized into the page, not the whole catalog.
type SignupFormProps = {
  copy: Messages['signup'];
};

export function SignupForm({ copy }: SignupFormProps) {
  return (
    <form class="signup-form stack" onSubmit={handleSubmit}>
      <label class="signup-form__field stack">
        <span class="signup-form__label">{copy.fullName}</span>
        <input class="signup-form__input" name="fullname" autocomplete="name" required />
      </label>
      <label class="signup-form__field stack">
        <span class="signup-form__label">{copy.email}</span>
        <input class="signup-form__input" name="email" type="email" autocomplete="email" required />
      </label>
      <label class="signup-form__field stack">
        <span class="signup-form__label">{copy.password}</span>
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
        {copy.submit}
      </button>
    </form>
  );
}
