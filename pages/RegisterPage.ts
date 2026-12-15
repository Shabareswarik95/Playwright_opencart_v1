import { Locator, Page } from '@playwright/test';

import { AccountSuccessPage } from './AccountSuccessPage';

export type CustomerRegistrationData = {
    firstName: string;
    lastName: string;
    email: string;
    telephone: string;
    password: string;
};

export class RegisterPage {
    private readonly page: Page;

    // Locators
    private readonly pageHeading: Locator;
    private readonly firstNameInput: Locator;
    private readonly lastNameInput: Locator;
    private readonly emailInput: Locator;
    private readonly telephoneInput: Locator;
    private readonly passwordInput: Locator;
    private readonly confirmPasswordInput: Locator;
    private readonly privacyPolicyCheckbox: Locator;
    private readonly continueButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.pageHeading = page.getByRole('heading', { name: 'Register Account', exact: true });
        this.firstNameInput = page.locator('#input-firstname');
        this.lastNameInput = page.locator('#input-lastname');
        this.emailInput = page.locator('#input-email');
        this.telephoneInput = page.locator('#input-telephone');
        this.passwordInput = page.locator('#input-password');
        this.confirmPasswordInput = page.locator('#input-confirm');
        this.privacyPolicyCheckbox = page.locator('input[name="agree"]');
        this.continueButton = page.locator('input[value="Continue"]');
    }

    /**
     * Checks whether the registration page is displayed
     * @returns Promise<boolean> - true when registration is displayed
     */
    async isRegistrationPageExists(): Promise<boolean> {
        try {
            return await this.pageHeading.isVisible();
        } catch (error) {
            console.log(`Error checking registration page: ${error}`);
            return false;
        }
    }

    /**
     * Completes customer registration
     * @param customer - Dynamically generated customer data
     * @returns Promise<AccountSuccessPage> - account-created page
     */
    async completeRegistration(customer: CustomerRegistrationData): Promise<AccountSuccessPage> {
        await this.firstNameInput.fill(customer.firstName);
        await this.lastNameInput.fill(customer.lastName);
        await this.emailInput.fill(customer.email);
        await this.telephoneInput.fill(customer.telephone);
        await this.passwordInput.fill(customer.password);
        await this.confirmPasswordInput.fill(customer.password);
        await this.privacyPolicyCheckbox.check();
        await this.continueButton.click();
        await this.page.waitForURL(/route=account\/success/);
        return new AccountSuccessPage(this.page);
    }
}
