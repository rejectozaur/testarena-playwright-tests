import { Page, Locator } from '@playwright/test';

export class TopNavbar {
  readonly selectedProject: Locator;
  readonly projectsDropdown: Locator;
  readonly projectStatusLabel: Locator;
  readonly userProfileLink: Locator;
  readonly adminPanelLink: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.selectedProject = page.locator('#activeProject_chosen .chosen-single');
    this.projectsDropdown = page.locator('.j_projectsForm .chosen-drop');
    this.projectStatusLabel = page.locator('.top_left span:has(> [class^="status_"])');
    this.userProfileLink = page.locator('.top_avatar_header');
    this.adminPanelLink = page.locator('.header_admin a');
    this.logoutLink = page.locator('.header_logout a');
  }

  async selectProject(projectName: string): Promise<void> {
    await this.selectedProject.click();
    await this.projectsDropdown.locator('li').filter({ hasText: projectName }).click();
  }
}
