import { test as base } from '@playwright/test';
import HomePage from '../pages/home.page';

export type MyFixtures = {
    home: HomePage;
};

export const test = base.extend<MyFixtures>({
    home: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
    }
});

export { expect , Page, Locator, Response } from "@playwright/test";