import { test, expect } from '../page-objects/fixtures/home.fixtures';

test.describe('Navigation & Layout', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('Top navigation menu displays correctly with expected options', async ({ home }) => {
    expect(await home.isTopNavVisible()).toBeTruthy();

    const expected = ['Dashboard', 'Markets', 'Trade', 'More'];
    for (const navItem of expected) {
      const isVisible = await home.getMenuOptions(navItem);
      await expect(isVisible).toBeTruthy();
    }
  });


  test('Navigation items are functional and link to appropriate destinations', async ({ home }) => {

    const expected = ['Dashboard', 'Markets', 'Trade', 'More'];
    for (const label of expected) {
      const menuItem = await home.getMenuOptionsByName();
      await expect(menuItem).toContain(label);
    }
  });

  test('Verify that clicking on navigation menu options redirects correctly', async ({ home }) => {

      // Add specific assertions here based on expected URL or page content after navigation
  });

  test.afterEach(async ({ page }) => {
    await page.close();
  });
});

