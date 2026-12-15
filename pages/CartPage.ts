import { Locator, Page } from '@playwright/test';

export class CartPage {
    private readonly page: Page;

    // Locators
    private readonly pageHeading: Locator;
    private readonly cartRow: Locator;
    private readonly cartTotalRow: Locator;
    private readonly errorAlerts: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.pageHeading = page.getByRole('heading', { name: /^Shopping Cart/ });
        this.cartRow = page.locator('div.table-responsive table tbody tr').first();
        this.cartTotalRow = page.locator('div.col-sm-4 table tr').filter({
            has: page.locator('strong', { hasText: 'Total:' })
        });
        this.errorAlerts = page.locator('div.alert-danger').filter({
            hasNotText: 'Products marked with ***'
        });
    }

    /**
     * Checks whether the shopping cart page is displayed
     * @returns Promise<boolean> - true when the cart page is displayed
     */
    async isCartPageExists(): Promise<boolean> {
        try {
            return await this.pageHeading.isVisible();
        } catch (error) {
            console.log(`Error checking cart page: ${error}`);
            return false;
        }
    }

    /**
     * Checks whether the requested product is in the cart
     * @param productName - Product name to find
     * @returns Promise<boolean> - true when the product is in the cart
     */
    async isProductInCart(productName: string): Promise<boolean> {
        try {
            return await this.cartRow.filter({ hasText: productName }).count() > 0;
        } catch (error) {
            console.log(`Error checking cart product: ${error}`);
            return false;
        }
    }

    /**
     * Reads the selected product quantity
     * @returns Promise<string> - quantity value
     */
    async getQuantity(): Promise<string> {
        return await this.cartRow.locator('input[name^="quantity"]').inputValue();
    }

    /**
     * Reads the product unit price
     * @returns Promise<string> - unit price text
     */
    async getUnitPrice(): Promise<string> {
        return await this.cartRow.locator('td').nth(4).innerText();
    }

    /**
     * Reads the applicable cart total
     * @returns Promise<string> - cart total text
     */
    async getCartTotal(): Promise<string> {
        return await this.cartTotalRow.locator('td').last().innerText();
    }

    /**
     * Checks whether the cart page contains error alerts
     * @returns Promise<boolean> - true when no error alerts are present
     */
    async isErrorFree(): Promise<boolean> {
        try {
            return await this.errorAlerts.count() === 0;
        } catch (error) {
            console.log(`Error checking cart errors: ${error}`);
            return false;
        }
    }
}
