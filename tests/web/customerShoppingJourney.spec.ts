/**
 * Test Case: Complete customer shopping journey
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Open the application
 * 2) Open the storefront
 * 3) Register a unique customer
 * 4) Verify registration
 * 5) Log out
 * 6) Log in with registered credentials
 * 7) Verify authentication
 * 8) Search for a known product
 * 9) Open product details
 * 10) Add the product to the cart
 * 11) Open the shopping cart
 * 12) Verify the product
 * 13) Verify quantity
 * 14) Verify price and cart total
 * 15) Verify the journey has no errors
 */

import { expect, test } from '../../fixtures/pageFixtures';
import { AccountPage } from '../../pages/AccountPage';
import { AccountSuccessPage } from '../../pages/AccountSuccessPage';
import { CartPage } from '../../pages/CartPage';
import { ProductPage } from '../../pages/ProductPage';
import { SearchResultsPage } from '../../pages/SearchResultsPage';
import { StorefrontHomePage } from '../../pages/StorefrontHomePage';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { Helper } from '../../utils/helper';

test('Complete customer shopping journey @master @sanity @regression @web', async ({ homePage }) => {
    const customer = RandomDataUtil.generateUniqueCustomerRegistrationPayload();
    const product = Helper.getProductDetails();

    let storefrontHomePage: StorefrontHomePage;
    let accountSuccessPage: AccountSuccessPage;
    let accountPage: AccountPage;
    let searchResultsPage: SearchResultsPage;
    let productPage: ProductPage;
    let cartPage: CartPage;

    await test.step('1) Open the application', async () => {
        expect(await homePage.isDemoPageExists()).toBeTruthy();
    });

    await test.step('2) Open the storefront', async () => {
        storefrontHomePage = await homePage.openStorefront();
        expect(await storefrontHomePage.isStorefrontHomePageExists()).toBeTruthy();
    });

    await test.step('3) Register a unique customer', async () => {
        const registerPage = await storefrontHomePage.navigateToRegister();
        expect(await registerPage.isRegistrationPageExists()).toBeTruthy();
        accountSuccessPage = await registerPage.completeRegistration(customer);
    });

    await test.step('4) Verify successful registration', async () => {
        expect(await accountSuccessPage.isAccountCreated()).toBeTruthy();
        accountPage = await accountSuccessPage.continue();
        expect(await accountPage.isAccountPageExists()).toBeTruthy();
        storefrontHomePage = await accountPage.navigateToHome();
    });

    await test.step('5) Log out', async () => {
        const logoutPage = await storefrontHomePage.navigateToLogout();
        expect(await logoutPage.isLogoutPageExists()).toBeTruthy();
        storefrontHomePage = await logoutPage.continue();
        expect(await storefrontHomePage.isLoginAvailable()).toBeTruthy();
    });

    await test.step('6) Log in with registered credentials', async () => {
        const loginPage = await storefrontHomePage.navigateToLogin();
        expect(await loginPage.isLoginPageExists()).toBeTruthy();
        accountPage = await loginPage.login(customer.email, customer.password);
    });

    await test.step('7) Verify successful authentication', async () => {
        expect(await accountPage.isAccountPageExists()).toBeTruthy();
        storefrontHomePage = await accountPage.navigateToHome();
    });

    await test.step('8) Search for a known product', async () => {
        searchResultsPage = await storefrontHomePage.searchProduct(product.productName);
        expect(await searchResultsPage.isSearchResultsPageExists()).toBeTruthy();
    });

    await test.step('9) Open the product details page', async () => {
        expect(await searchResultsPage.isProductDisplayed(product.productName)).toBeTruthy();
        productPage = await searchResultsPage.openProduct(product.productName);
        expect(await productPage.isProductPageExists(product.productName)).toBeTruthy();
    });

    await test.step('10) Add the product to the cart', async () => {
        await productPage.addToCart(product.productQuantity);
        expect(await productPage.isAddedToCart()).toBeTruthy();
    });

    await test.step('11) Open the shopping cart', async () => {
        cartPage = await productPage.openCart();
        expect(await cartPage.isCartPageExists()).toBeTruthy();
    });

    await test.step('12) Verify the correct product', async () => {
        expect(await cartPage.isProductInCart(product.productName)).toBeTruthy();
    });

    await test.step('13) Verify the quantity', async () => {
        expect(await cartPage.getQuantity()).toBe(product.productQuantity);
    });

    await test.step('14) Verify the product price and cart total', async () => {
        const expectedPrice = Helper.convertPriceToNumber(product.totalPrice);
        expect(Helper.convertPriceToNumber(await cartPage.getUnitPrice())).toBe(expectedPrice);
        expect(Helper.convertPriceToNumber(await cartPage.getCartTotal())).toBe(expectedPrice);
    });

    await test.step('15) Verify the journey finishes without errors', async () => {
        expect(await cartPage.isErrorFree()).toBeTruthy();
        console.log('✅ Complete customer shopping journey passed');
    });
});
