import { Locator, Page } from '@playwright/test';

import { StorefrontHomePage } from './StorefrontHomePage';

export class AccountPage {
    private readonly page: Page;

    // Locators
    private readonly pageHeading: Locator;
    private readonly logoLink: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.pageHeading = page.locator('#content').getByRole('heading', {
            name: 'My Account',
            exact: true
        });
        this.logoLink = page.locator('#logo a');
    }

    /**
     * Checks whether the authenticated account page is displayed
     * @returns Promise<boolean> - true when the account page is displayed
     */
    async isAccountPageExists(): Promise<boolean> {
        try {
            return await this.pageHeading.isVisible();
        } catch (error) {
            console.log(`Error checking account page: ${error}`);
            return false;
        }
    }

    /**
     * Opens the storefront home page
     * @returns Promise<StorefrontHomePage> - storefront home page
     */
    async navigateToHome(): Promise<StorefrontHomePage> {
        await this.logoLink.click();
        await this.page.waitForLoadState('domcontentloaded');
        return new StorefrontHomePage(this.page);
    }
}
