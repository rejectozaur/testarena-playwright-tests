import { BasePage } from './base.page';
import { Page, Locator } from '@playwright/test';

export class LoginPage extends BasePage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginBtn: Locator;
  readonly loginFormErrors: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.emailInput = page.locator('#email'); // CSS selectors, because the app works in 2 languages
    this.passwordInput = page.locator('#password');
    this.loginBtn = page.locator('#login');
    this.loginFormErrors = page.locator('.login_form_error'); // NOTE: places where validation alerts for given input appear is inconsistent and requires a fix on the developer's app side. This here is a workaround.
  }

  async fillForm(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email); // TODO use masking secrets https://currents.dev/posts/playwright-avoid-data-leak
    await this.passwordInput.fill(password);
  }

  async submitForm(): Promise<void> {
    await this.loginBtn.click();
  }
}
