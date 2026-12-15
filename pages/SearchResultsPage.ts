import { Locator, Page } from '@playwright/test';

import { ProductPage } from './ProductPage';

export class SearchResultsPage {
    private readonly page: Page;

    // Locators
    private readonly pageHeading: Locator;
    private readonly productLinks: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.pageHeading = page.getByRole('heading', { name: /^Search - / });
        this.productLinks = page.locator('div.product-layout h4 a');
    }

    /**
     * Checks whether the search results page is displayed
     * @returns Promise<boolean> - true when search results are displayed
     */
    async isSearchResultsPageExists(): Promise<boolean> {
        try {
            return await this.pageHeading.isVisible();
        } catch (error) {
            console.log(`Error checking search results page: ${error}`);
            return false;
        }
    }

    /**
     * Checks whether the requested product appears in search results
     * @param productName - Product name to find
     * @returns Promise<boolean> - true when the product is displayed
     */
    async isProductDisplayed(productName: string): Promise<boolean> {
        try {
            return await this.productLinks.filter({ hasText: productName }).first().isVisible();
        } catch (error) {
            console.log(`Error checking product search result: ${error}`);
            return false;
        }
    }

    /**
     * Opens the requested product details page
     * @param productName - Product name to open
     * @returns Promise<ProductPage> - product details page
     */
    async openProduct(productName: string): Promise<ProductPage> {
        await this.productLinks.filter({ hasText: productName }).first().click();
        await this.page.waitForURL(/route=product\/product/);
        return new ProductPage(this.page);
    }
}
