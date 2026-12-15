import { Locator, Page } from '@playwright/test';

import { AccountPage } from './AccountPage';

export class LoginPage {
    private readonly page: Page;

    // Locators
    private readonly pageHeading: Locator;
    private readonly emailInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.pageHeading = page.locator('#content').getByRole('heading', {
            name: 'Returning Customer',
            exact: true
        });
        this.emailInput = page.locator('#input-email');
        this.passwordInput = page.locator('#input-password');
        this.loginButton = page.locator('input[value="Login"]');
    }

    /**
     * Checks whether the login page is displayed
     * @returns Promise<boolean> - true when login is displayed
     */
    async isLoginPageExists(): Promise<boolean> {
        try {
            return await this.pageHeading.isVisible();
        } catch (error) {
            console.log(`Error checking login page: ${error}`);
            return false;
        }
    }

    /**
     * Logs in using newly registered credentials
     * @param email - Registered customer email
     * @param password - Registered customer password
     * @returns Promise<AccountPage> - authenticated account page
     */
    async login(email: string, password: string): Promise<AccountPage> {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
        await this.page.waitForURL(/route=account\/account/, {
            waitUntil: 'domcontentloaded'
        });
        return new AccountPage(this.page);
    }
}
