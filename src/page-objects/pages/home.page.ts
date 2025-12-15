import { BasePage } from '../base.page';
import HomeLocators from '../locators/home.locators';
import { waits } from '../utils/waits';


export default class HomePage extends BasePage {
  readonly locators: HomeLocators = new HomeLocators(this.page);

// True if top navigation banner is visible
  async isTopNavVisible() {
    const topMenu = this.locators.topMenu()
    return await topMenu.isVisible();
  }
  async getMenuOptions(option: string) {
    const optionsLocator = this.locators.topMenuOptions(option);
    await waits.waitForVisible(optionsLocator);
    return await optionsLocator.isVisible();
  }

    async getMenuOptionsByName() {
    const optionsLocator = this.locators.topMenuText();
    return await optionsLocator.textContent();
  }

    async verifyMenuOptionsLinks(option: string) {
    const optionsLocator = this.locators.topMenuOptions(option);
    await waits.waitForVisible(optionsLocator);
    return await optionsLocator.click();
  }
}