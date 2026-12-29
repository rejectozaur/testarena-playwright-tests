import { Page, Locator } from '@playwright/test';

export class LeftMenu {
  readonly root: Locator;
  readonly logoLink: Locator;
  readonly dashboardLink: Locator;
  readonly projectLink: Locator;
  readonly releasesLink: Locator;
  readonly environmentsLink: Locator;
  readonly versionsLink: Locator;
  readonly tagsLink: Locator;
  readonly tasksLink: Locator;
  readonly issuesLink: Locator;
  readonly testBaseLink: Locator;
  readonly filesLink: Locator;

  constructor(page: Page) {
    this.root = page.locator('#left_header_menu #wrapper');
    this.logoLink = page.locator('#header_logo');
    this.dashboardLink = this.root.getByRole('link', { name: 'Dashboard' });
    this.projectLink = this.root.getByRole('link', { name: 'Project' });
    this.releasesLink = this.root.getByRole('link', { name: 'Releases' });
    this.environmentsLink = this.root.getByRole('link', { name: 'Environments' });
    this.versionsLink = this.root.getByRole('link', { name: 'Versions' });
    this.tagsLink = this.root.getByRole('link', { name: 'Tags' });
    this.tasksLink = this.root.getByRole('link', { name: 'Tasks' });
    this.issuesLink = this.root.getByRole('link', { name: 'Issues' });
    this.testBaseLink = this.root.getByRole('link', { name: 'Test Base' });
    this.filesLink = this.root.getByRole('link', { name: 'Files' });
  }
}
