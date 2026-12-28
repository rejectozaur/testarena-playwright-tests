# Playwright (with Typescript) tests for TestArena

End-to-end tests for [TestArena](http://testarena.pl/demo), a free test management tool with a public demo. This is a non-commercial project. I don't develop the app, I only test it.

**Stack:** Playwright, TypeScript, GitHub Actions

## Getting started

You need the Node.js version given in `package.json` (`engines`) and a TestArena demo account. Owners provide credentials [here](http://beta.demo.testarena.pl/).

```bash
npm ci
npx playwright install chromium
cp .env.example .env.beta
```

Fill in `.env.beta`:

| Variable        | Description                |
| --------------- | -------------------------- |
| `BASE_URL`      | Address of the tested app  |
| `USER_EMAIL`    | Email of your test account |
| `USER_PASSWORD` | Password of that account   |

`.env.beta` is ignored by Git.

For commercial apps: keep credentials in a password manager. Never in the codebase.

## Running the tests

```bash
npm test                    # all tests
npm test -- --ui            # Playwright UI mode
npm run typecheck           # TypeScript check
npx playwright show-report  # last HTML report
```

## Project structure

```
page-objects/pages/   page objects: locators and actions
test-data/            input data and expected error messages
tests/                test specs
.github/workflows/    CI configuration
```

## Design decisions

- **Login form errors are intentionally matched by text, not by field.** The "incorrect email and/or password" message moves to a different place when CAPTCHA is shown, so checking its position would make the tests flaky. The app is no longer developed, so I don't expect this to change.
- **Some elements are located by id.** The app is available in Polish and English and has no test id attributes, while its ids don't depend on the language. For now, the tests cover English version only.
- **Secrets can leak through Playwright reports and traces.** The risk is low here because the demo app is public and free. A commercial project would need proper safeguards, such as masking sensitive data ([more on this topic](https://currents.dev/posts/playwright-avoid-data-leak)).

## Known limitations

- The app can show a CAPTCHA, which I don't try to bypass, because that would violate its terms of use. The validation errors for the login form still appear, but the successful login test may fail when CAPTCHA is shown.
- The tests depend on a public demo, so they can fail when the app is down or its error messages change.
- The app has inconsistent implementation of where the login form validation errors appear.
