import { type Page } from '@playwright/test';
import { waits } from './utils/waits';

export abstract class BasePage {
    constructor(protected readonly page: Page) {}

  async navigate(path: string = '/') {
    await this.page.goto(path);
    waits.waitForPageReady(this.page);
    waits.waitForNetworkIdle(this.page);
  }
}