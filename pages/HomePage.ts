import { Locator, Page } from '@playwright/test';

import { StorefrontHomePage } from './StorefrontHomePage';

export class HomePage {
    private readonly page: Page;

    // Locators
    private readonly frontendLink: Locator;
    private readonly storefrontLogo: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.frontendLink = page.getByRole('link', { name: 'Frontend', exact: true });
        this.storefrontLogo = page.locator('#logo a');
    }

    /**
     * Checks whether the OpenCart demo landing page is displayed
     * @returns Promise<boolean> - true when the demo page or storefront is displayed
     */
    async isDemoPageExists(): Promise<boolean> {
        try {
            return await this.storefrontLogo.isVisible() || await this.frontendLink.isVisible();
        } catch (error) {
            console.log(`Error checking demo page: ${error}`);
            return false;
        }
    }

    /**
     * Opens the OpenCart storefront from the demo landing page
     * @returns Promise<StorefrontHomePage> - storefront home page
     */
    async openStorefront(): Promise<StorefrontHomePage> {
        if (await this.storefrontLogo.isVisible()) {
            return new StorefrontHomePage(this.page);
        }

        await this.frontendLink.click();
        await this.page.waitForLoadState('domcontentloaded');

        const storefrontPage = this.page.context().pages()
            .find((openPage) => openPage.url().includes('demo.opencart.com'));

        if (!storefrontPage) {
            throw new Error('OpenCart storefront did not open from the demo page');
        }

        await storefrontPage.waitForLoadState('domcontentloaded');
        return new StorefrontHomePage(storefrontPage);
    }
}
