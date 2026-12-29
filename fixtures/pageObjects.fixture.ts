import { test as base } from '@playwright/test';
import { LoginPage } from '../page-objects/pages/login.page';
import { TopNavbar } from '../page-objects/components/topNavbar.component';
import { LeftMenu } from '../page-objects/components/leftMenu.component';

type PageObjects = {
  loginPage: LoginPage;
  topNavbar: TopNavbar;
  leftMenu: LeftMenu;
};

export const test = base.extend<PageObjects>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  topNavbar: async ({ page }, use) => {
    await use(new TopNavbar(page));
  },
  leftMenu: async ({ page }, use) => {
    await use(new LeftMenu(page));
  },
});

export { expect } from '@playwright/test';
