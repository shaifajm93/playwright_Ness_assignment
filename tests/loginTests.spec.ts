import { test, expect } from '@playwright/test';
import { LoginPage } from '../page/loginPage';
import { request } from 'http';

test('verify login to the appliccation and add employee', async ({ page }) => {
    const loginPage = new LoginPage(page);


    await page.goto('https://opensource-demo.orangehrmlive.com');
    
    await loginPage.logInToAPP('Admin', 'admin123');
    expect(page.url()).toBe('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');

    await loginPage.navigateToPIM();
    await loginPage.cliclOnAddEmployee();
    await loginPage.fillEmployeeForm('John', 'Tester');

    await loginPage.verifyEmployeeAddSuccessfully();

});


test('apiTest -Positive', async ({ request }) => {

    const response = await request.get('https://reqres.in/api/users?page=2');
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    console.log(responseBody);

    const totalPages = responseBody.total_pages;
    expect(totalPages).toBe(2);

    const userEmail = responseBody.data[0].email;
    expect(userEmail).toContain('@reqres.in')

});


test('apiTest -Negative', async ({ request }) => {

    const response = await request.get('https://reqres.in/api/users?page=9999');

    expect(response.status()).toBe(404);


});

