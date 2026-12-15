import { Locator, Page } from '@playwright/test';

import { CartPage } from './CartPage';

export class ProductPage {
    private readonly page: Page;

    // Locators
    private readonly pageHeading: Locator;
    private readonly quantityInput: Locator;
    private readonly addToCartButton: Locator;
    private readonly successAlert: Locator;
    private readonly cartLink: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.pageHeading = page.locator('h1');
        this.quantityInput = page.locator('#input-quantity');
        this.addToCartButton = page.locator('#button-cart');
        this.successAlert = page.locator('div.alert-success');
        this.cartLink = page.locator('div.alert-success a[href*="checkout/cart"]').first();
    }

    /**
     * Checks whether the requested product details page is displayed
     * @param productName - Expected product name
     * @returns Promise<boolean> - true when the product page is displayed
     */
    async isProductPageExists(productName: string): Promise<boolean> {
        try {
            return await this.pageHeading.getByText(productName, { exact: true }).isVisible();
        } catch (error) {
            console.log(`Error checking product page: ${error}`);
            return false;
        }
    }

    /**
     * Adds the product to the cart
     * @param quantity - Requested product quantity
     */
    async addToCart(quantity: string): Promise<void> {
        await this.quantityInput.fill(quantity);
        await this.addToCartButton.click();
        await this.successAlert.waitFor({ state: 'visible' });
    }

    /**
     * Checks whether the cart-success message is displayed
     * @returns Promise<boolean> - true when the success message is displayed
     */
    async isAddedToCart(): Promise<boolean> {
        try {
            return await this.successAlert.isVisible();
        } catch (error) {
            console.log(`Error checking cart success message: ${error}`);
            return false;
        }
    }

    /**
     * Opens the shopping cart from the product page
     * @returns Promise<CartPage> - shopping cart page
     */
    async openCart(): Promise<CartPage> {
        await this.cartLink.click();
        await this.page.waitForURL(/route=checkout\/cart/);
        return new CartPage(this.page);
    }
}
