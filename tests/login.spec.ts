import { test, expect } from '../fixtures/pageObjects.fixture';
import { userCredentials } from '../test-data/login.data';

test.beforeEach(async ({ page }) => {
  await page.goto('/zmien_jezyk/en_US');
  await page.goto('/login', { waitUntil: 'domcontentloaded' });
});

// NOTE for tech recruiters: the free application I test here has CAPTCHA, but submitting invalid/empty credentials still throws expected validation errors. I cannot try bypassing CAPTCHA, without violating terms of its use.
test.describe("User can't log in", () => {
  for (const { name, email, password, expectedErrors } of userCredentials.invalidLogins) {
    test(`with ${name}`, async ({ page, loginPage }) => {
      await loginPage.fillForm(email, password);
      await loginPage.submitForm();
      await page.waitForURL('/login_proccess', { waitUntil: 'domcontentloaded' });
      await expect(loginPage.loginFormErrors).toContainText(Object.values(expectedErrors));

      // NOTE: wanted to define selectors for where the errors appear and assert their value, but their behaviour is inconsistently implemented in the test application, so it wouldn't work. They jump within the form's area.
    });
  }
});

test('User logs in successfully with valid credentials', async ({ page, loginPage, topNavbar }) => {
  const { validUser } = userCredentials;
  await loginPage.fillForm(validUser.email, validUser.password);
  await loginPage.submitForm();
  await page.waitForURL('/', { waitUntil: 'domcontentloaded' });
  await expect(topNavbar.userProfileLink).toContainText(validUser.email);
});

// TODO blocked account
// TODO deactivated account
// TODO unverified account
// TODO deleted account
