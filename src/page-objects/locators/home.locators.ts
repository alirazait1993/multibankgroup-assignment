import type { Locator } from "@playwright/test";
import { BaseLocator } from '../base.locators';

export default class HomeLocators extends BaseLocator {

  topMenu(): Locator {
    return this.page.getByRole('banner');
  }

    topMenuText(): Locator {
    return this.page.getByText('DashboardMarketsTradeMore');
  }

  topMenuOptions(optionText: string): Locator {
    return this.page.getByText(optionText, { exact: true });
  }
}