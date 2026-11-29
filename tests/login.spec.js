const { test, expect } = require('../fixtures/baseFixture');
const loginData = require('../test-data/loginData');

for (const data of loginData) {
    test(`Login Test - ${data.testName}`, async ({ page, loginPage }) => {

        await loginPage.navigate();
        await loginPage.login(data.username, data.password);

        if (data.expectedResult === 'success') {
            await expect(page).toHaveURL(/inventory/);
            await expect(loginPage.pageTitle).toHaveText('Products');
        } else {
            await expect(loginPage.errorMessage).toBeVisible();
        }
    });
}