import { Locator, Page } from '@playwright/test';

import { LoginPage } from './LoginPage';
import { LogoutPage } from './LogoutPage';
import { RegisterPage } from './RegisterPage';
import { SearchResultsPage } from './SearchResultsPage';

export class StorefrontHomePage {
    private readonly page: Page;

    // Locators
    private readonly logoLink: Locator;
    private readonly myAccountMenu: Locator;
    private readonly registerLink: Locator;
    private readonly loginLink: Locator;
    private readonly logoutLink: Locator;
    private readonly searchInput: Locator;
    private readonly searchButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.logoLink = page.locator('#logo a');
        this.myAccountMenu = page.locator('a[title="My Account"]');
        this.registerLink = page.locator('a[href*="route=account/register"]');
        this.loginLink = page.locator('a[href*="route=account/login"]');
        this.logoutLink = page.locator('a[href*="route=account/logout"]');
        this.searchInput = page.locator('#search input[name="search"]');
        this.searchButton = page.locator('#search button[type="button"]');
    }

    /**
     * Checks whether the storefront home page is displayed
     * @returns Promise<boolean> - true when the storefront is displayed
     */
    async isStorefrontHomePageExists(): Promise<boolean> {
        try {
            return await this.logoLink.isVisible();
        } catch (error) {
            console.log(`Error checking storefront home page: ${error}`);
            return false;
        }
    }

    /**
     * Opens the customer registration page
     * @returns Promise<RegisterPage> - registration page
     */
    async navigateToRegister(): Promise<RegisterPage> {
        await this.myAccountMenu.click();
        await this.registerLink.click();
        await this.page.waitForURL(/route=account\/register/);
        return new RegisterPage(this.page);
    }

    /**
     * Opens the customer login page
     * @returns Promise<LoginPage> - login page
     */
    async navigateToLogin(): Promise<LoginPage> {
        await this.myAccountMenu.click();
        await this.loginLink.click();
        await this.page.waitForURL(/route=account\/login/);
        return new LoginPage(this.page);
    }

    /**
     * Opens the customer logout flow
     * @returns Promise<LogoutPage> - logout page
     */
    async navigateToLogout(): Promise<LogoutPage> {
        await this.myAccountMenu.click();
        await this.logoutLink.click();
        await this.page.waitForURL(/route=account\/logout/);
        return new LogoutPage(this.page);
    }

    /**
     * Checks whether login is available in the account menu
     * @returns Promise<boolean> - true when login is available
     */
    async isLoginAvailable(): Promise<boolean> {
        try {
            await this.myAccountMenu.click();
            const isVisible = await this.loginLink.isVisible();
            await this.myAccountMenu.click();
            return isVisible;
        } catch (error) {
            console.log(`Error checking login availability: ${error}`);
            return false;
        }
    }

    /**
     * Searches for a known product
     * @param productName - Product name to search for
     * @returns Promise<SearchResultsPage> - search results page
     */
    async searchProduct(productName: string): Promise<SearchResultsPage> {
        await this.searchInput.fill(productName);
        await this.searchButton.click();
        await this.page.waitForURL(/route=product\/search/);
        return new SearchResultsPage(this.page);
    }
}
