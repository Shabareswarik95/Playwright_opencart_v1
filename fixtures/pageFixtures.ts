import { test as base } from '@playwright/test';
import dotenv from 'dotenv';

import { AccountPage } from '../pages/AccountPage';
import { AccountSuccessPage } from '../pages/AccountSuccessPage';
import { CartPage } from '../pages/CartPage';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { LogoutPage } from '../pages/LogoutPage';
import { ProductPage } from '../pages/ProductPage';
import { RegisterPage } from '../pages/RegisterPage';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { StorefrontHomePage } from '../pages/StorefrontHomePage';

dotenv.config();

const APP_URL = process.env.WEB_APP_URL || 'https://www.opencart.com/index.php?route=cms/demo';

type PageFixtures = {
    homePage: HomePage;
    storefrontHomePage: StorefrontHomePage;
    registerPage: RegisterPage;
    accountSuccessPage: AccountSuccessPage;
    loginPage: LoginPage;
    accountPage: AccountPage;
    logoutPage: LogoutPage;
    searchResultsPage: SearchResultsPage;
    productPage: ProductPage;
    cartPage: CartPage;
};

export const test = base.extend<PageFixtures>({
    homePage: async ({ page }, use) => {
        await page.goto(APP_URL, { waitUntil: 'domcontentloaded' });
        await use(new HomePage(page));
    },
    storefrontHomePage: async ({ page }, use) => {
        await use(new StorefrontHomePage(page));
    },
    registerPage: async ({ page }, use) => {
        await use(new RegisterPage(page));
    },
    accountSuccessPage: async ({ page }, use) => {
        await use(new AccountSuccessPage(page));
    },
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    accountPage: async ({ page }, use) => {
        await use(new AccountPage(page));
    },
    logoutPage: async ({ page }, use) => {
        await use(new LogoutPage(page));
    },
    searchResultsPage: async ({ page }, use) => {
        await use(new SearchResultsPage(page));
    },
    productPage: async ({ page }, use) => {
        await use(new ProductPage(page));
    },
    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    }
});

test.afterEach(async ({ context }) => {
    await context.close();
});

export { expect } from '@playwright/test';
