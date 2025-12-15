import { Locator, Page } from '@playwright/test';

export const waits = {
    
    async waitForVisible(locator: Locator, timeout = 20000) {
        await locator.waitFor({ state: 'visible', timeout });
    },

    async waitForPageReady(page: Page, timeout = 20000) {
        await page.waitForLoadState('domcontentloaded', { timeout }).catch(() => { });
    },

    async waitForNetworkIdle(page: Page, timeout = 20000) {
        await page.waitForLoadState('networkidle', { timeout }).catch(() => { });
    }
};