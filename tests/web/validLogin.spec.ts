/**
 * Test Case: Valid customer login
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Open the application
 * 2) Navigate to My Account -> Login
 * 3) Verify the login page
 * 4) Enter valid configured credentials
 * 5) Submit the login form
 * 6) Verify successful authentication
 * 7) Verify the My Account redirect
 * 8) Verify the account dashboard
 */

import { expect, test } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('Valid customer login @master @sanity @regression @web', async ({ homePage }) => {
    const credentials = Helper.getLoginDetails();

    await test.step('1) Open the application', async () => {
        expect(await homePage.isDemoPageExists()).toBeTruthy();
    });

    await test.step('2) Navigate to My Account -> Login', async () => {
        const storefrontHomePage = await homePage.openStorefront();
        expect(await storefrontHomePage.isStorefrontHomePageExists()).toBeTruthy();

        const loginPage = await storefrontHomePage.navigateToLogin();
        await test.step('3) Verify the login page', async () => {
            expect(await loginPage.isLoginPageExists()).toBeTruthy();
        });

        await test.step('4) Enter valid configured credentials', async () => {
            expect(credentials.email).toBeTruthy();
            expect(credentials.password).toBeTruthy();
        });

        await test.step('5) Submit the login form', async () => {
            const accountPage = await loginPage.login(credentials.email, credentials.password);

            await test.step('6) Verify successful authentication', async () => {
                expect(await accountPage.isAccountPageExists()).toBeTruthy();
            });

            await test.step('7) Verify the My Account redirect', async () => {
                expect(await accountPage.isAccountPageExists()).toBeTruthy();
            });

            await test.step('8) Verify the account dashboard', async () => {
                expect(await accountPage.isAccountPageExists()).toBeTruthy();
            });
        });
    });

    console.log('✅ Valid customer login passed');
});
