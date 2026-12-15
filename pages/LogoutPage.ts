import { Locator, Page } from '@playwright/test';

import { StorefrontHomePage } from './StorefrontHomePage';

export class LogoutPage {
    private readonly page: Page;

    // Locators
    private readonly pageHeading: Locator;
    private readonly continueButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.pageHeading = page.getByRole('heading', { name: 'Account Logout', exact: true });
        this.continueButton = page.locator('a.btn-primary', { hasText: 'Continue' });
    }

    /**
     * Checks whether the logout confirmation page is displayed
     * @returns Promise<boolean> - true when logout confirmation is displayed
     */
    async isLogoutPageExists(): Promise<boolean> {
        try {
            return await this.pageHeading.isVisible();
        } catch (error) {
            console.log(`Error checking logout page: ${error}`);
            return false;
        }
    }

    /**
     * Continues to the storefront after logout
     * @returns Promise<StorefrontHomePage> - storefront home page
     */
    async continue(): Promise<StorefrontHomePage> {
        await this.continueButton.click();
        await this.page.waitForURL(/route=common\/home/);
        return new StorefrontHomePage(this.page);
    }
}
