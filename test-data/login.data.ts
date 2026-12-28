function requireEnv(name: 'USER_EMAIL' | 'USER_PASSWORD'): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required test env variable: ${name}`);
  }
  return value;
}

const FAKE_EMAIL = 'fakeuser@example.com';
const FAKE_PASSWORD = 'fakePassword123!';
const OVERSIZED_INPUT = 'a'.repeat(250);

const expectedErrors = {
  blank: "This field can't be blank.",
  invalidEmail: 'Invalid email. Please enter your email again.',
  invalidEmailFormat: 'Invalid email format. Please enter your email again.',
  incorrectSet: 'Your email and/or password is incorrect.',
} as const;

type InvalidLogin = {
  name: string;
  email: string;
  password: string;
  expectedErrors: { email?: string; password?: string; form?: string };
};

const { blank, invalidEmail, invalidEmailFormat, incorrectSet } = expectedErrors;

const invalidLogins: InvalidLogin[] = [
  {
    name: 'empty form',
    email: '',
    password: '',
    expectedErrors: { email: blank, password: blank },
  },
  {
    name: 'empty email',
    email: '',
    password: FAKE_PASSWORD,
    expectedErrors: { email: blank, password: incorrectSet },
  },
  {
    name: 'empty password',
    email: FAKE_EMAIL,
    password: '',
    expectedErrors: { password: blank, form: incorrectSet },
  },
  {
    name: 'spaces only',
    email: '   ',
    password: '   ',
    expectedErrors: { email: blank, password: blank },
  },

  {
    name: 'email without @',
    email: 'nobody.example.com',
    password: FAKE_PASSWORD,
    expectedErrors: { email: invalidEmailFormat },
  },
  {
    name: 'email with two @',
    email: 'nobody@@example.com',
    password: FAKE_PASSWORD,
    expectedErrors: { email: invalidEmail, password: incorrectSet },
  },
  {
    name: 'email without local part',
    email: '@example.com',
    password: FAKE_PASSWORD,
    expectedErrors: { email: invalidEmailFormat, password: incorrectSet },
  },
  {
    name: 'email without domain',
    email: 'nobody@',
    password: FAKE_PASSWORD,
    expectedErrors: { email: invalidEmailFormat, password: incorrectSet },
  },
  {
    name: 'email with inner space',
    email: 'no body@example.com',
    password: FAKE_PASSWORD,
    expectedErrors: { email: invalidEmail, password: incorrectSet },
  },
  {
    name: 'email with double dot',
    email: 'nobody@example..com',
    password: FAKE_PASSWORD,
    expectedErrors: { email: invalidEmailFormat, password: incorrectSet },
  },
  {
    name: 'email with comma',
    email: 'nobody@example,com',
    password: FAKE_PASSWORD,
    expectedErrors: { email: invalidEmail, password: incorrectSet },
  },
  {
    name: 'very long email',
    email: `${OVERSIZED_INPUT}@example.com`,
    password: FAKE_PASSWORD,
    expectedErrors: { email: invalidEmail, password: incorrectSet },
  },
  {
    name: 'very long password',
    email: FAKE_EMAIL,
    password: OVERSIZED_INPUT,
    expectedErrors: { password: incorrectSet },
  },
  {
    name: 'non existing account',
    email: FAKE_EMAIL,
    password: FAKE_PASSWORD,
    expectedErrors: { form: incorrectSet },
  },
];

export const userCredentials = {
  validUser: {
    email: requireEnv('USER_EMAIL'),
    password: requireEnv('USER_PASSWORD'),
  },
  invalidLogins,
} as const;
