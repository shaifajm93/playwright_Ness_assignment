import { Page, Locator } from 'playwright';

export class LoginPage {


    readonly page: Page;
    readonly userName: Locator;
    readonly password: Locator;
    readonly login: Locator;
    readonly pim: Locator;
    readonly addEmployee: Locator;
    readonly firstName: Locator;
    readonly lastname: Locator;
    readonly saveBtn: Locator;
    readonly emplName: Locator;
    readonly invalidCreds: Locator;


    constructor(page: Page) {

        this.page = page;

        this.userName = page.locator("//input[@name='username']");
        this.password = page.locator("//input[@name='password']");
        this.login = page.locator("//button[@type='submit']");
        this.pim = page.locator("//span[text()='PIM']");
        this.addEmployee = page.locator("//a[text()='Add Employee']");
        this.firstName = page.locator("//input[@name='firstName']");
        this.lastname = page.locator("//input[@name='lastName']");
        this.saveBtn = page.locator("//button[@type='submit']");
        this.emplName = page.locator("//h6[text()='John Tester']");
        this.invalidCreds = page.locator("//p[text()='Invalid credentials']");

    }


    async logInToAPP(username: string, password: string) {

        await this.userName.fill(username);
        await this.password.fill(password);
        await this.login.click();
    }

    async navigateToPIM() {

        await this.pim.click();
    }

    async cliclOnAddEmployee() {

        await this.addEmployee.click();
    }

    async fillEmployeeForm(firstName: string, lastname: string) {

        await this.firstName.fill(firstName);
        await this.lastname.fill(lastname);
        await this.saveBtn.click();
    }

    async verifyEmployeeAddSuccessfully() {
        await this.emplName.isVisible();

    }

    async loginWithInvalidcredentials(username: string, password: string) {

        await this.userName.fill(username);
        await this.password.fill(password);
        await this.login.click();
    }

    async verifyInvalidMessage() {

        await this.invalidCreds.isVisible();
    }
}