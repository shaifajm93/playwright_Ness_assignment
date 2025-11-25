import { test, expect } from '@playwright/test';
import { LoginPage } from '../page/loginPage';


test('verify login to the appliccation and invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await page.goto('https://opensource-demo.orangehrmlive.com');
    await loginPage.loginWithInvalidcredentials('invalidUser', 'wrongPassword');
    await loginPage.verifyInvalidMessage();





})