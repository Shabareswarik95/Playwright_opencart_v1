import { Locator, Page } from '@playwright/test';

import { AccountPage } from './AccountPage';

export class AccountSuccessPage {
    private readonly page: Page;

    // Locators
    private readonly pageHeading: Locator;
    private readonly continueButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.pageHeading = page.getByRole('heading', {
            name: 'Your Account Has Been Created!',
            exact: true
        });
        this.continueButton = page.locator('a.btn-primary', { hasText: 'Continue' });
    }

    /**
     * Checks whether account creation succeeded
     * @returns Promise<boolean> - true when the success heading is displayed
     */
    async isAccountCreated(): Promise<boolean> {
        try {
            return await this.pageHeading.isVisible();
        } catch (error) {
            console.log(`Error checking account-created page: ${error}`);
            return false;
        }
    }

    /**
     * Continues to the authenticated account after registration
     * @returns Promise<AccountPage> - authenticated account page
     */
    async continue(): Promise<AccountPage> {
        await this.continueButton.click();
        await this.page.waitForURL(/route=account\/account/);
        return new AccountPage(this.page);
    }
}
