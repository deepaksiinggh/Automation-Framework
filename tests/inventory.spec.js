const { test, expect } = require('../fixtures/baseFixture');

test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
});

// TC-01: Verify inventory page after successful login
test('Verify inventory page after successful login', async ({ inventoryPage }) => {
    await expect(inventoryPage.pageTitle).toHaveText('Products');
    await expect(inventoryPage.productItems).toHaveCount(6);
});

// TC-02: Verify product names
test('Verify all product names are displayed', async ({ inventoryPage }) => {
    const productNames = await inventoryPage.getAllProductNames();

    expect(productNames).toEqual([
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light',
        'Sauce Labs Bolt T-Shirt',
        'Sauce Labs Fleece Jacket',
        'Sauce Labs Onesie',
        'Test.allTheThings() T-Shirt (Red)'
    ]);
});

// TC-03: Verify product prices are visible
test('Verify all product prices are displayed', async ({ inventoryPage }) => {
    await expect(inventoryPage.productPrices).toHaveCount(6);

    for (let i = 0; i < 6; i++) {
        await expect(inventoryPage.productPrices.nth(i)).toBeVisible();
    }
});

// TC-04: Verify product count
test('Verify inventory contains exactly 6 products', async ({ inventoryPage }) => {
    expect(await inventoryPage.getProductCount()).toBe(7);
    //6
});

// TC-05: Sort products A to Z
test('Verify products sorting A to Z', async ({ inventoryPage }) => {
    await inventoryPage.sortProducts('az');

    const productNames = await inventoryPage.getAllProductNames();

    const sortedNames = [...productNames].sort((a, b) => a.localeCompare(b));

    expect(productNames).toEqual(sortedNames);
});

// TC-06: Sort products Z to A
test('Verify products sorting Z to A', async ({ inventoryPage }) => {
    await inventoryPage.sortProducts('za');

    const productNames = await inventoryPage.getAllProductNames();

    const sortedNames = [...productNames].sort((a, b) => b.localeCompare(a));

    expect(productNames).toEqual(sortedNames);
});

// TC-07: Sort products price low to high
test('Verify products sorting price low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortProducts('lohi');

    const prices = await inventoryPage.productPrices.allTextContents();

    const numericPrices = prices.map(price =>
        Number(price.replace('$', ''))
    );

    const sortedPrices = [...numericPrices].sort((a, b) => a - b);

    expect(numericPrices).toEqual(sortedPrices);
});

// TC-08: Sort products price high to low
test('Verify products sorting price high to low', async ({ inventoryPage }) => {
    await inventoryPage.sortProducts('hilo');

    const prices = await inventoryPage.productPrices.allTextContents();

    const numericPrices = prices.map(price =>
        Number(price.replace('$', ''))
    );

    const sortedPrices = [...numericPrices].sort((a, b) => b - a);

    expect(numericPrices).toEqual(sortedPrices);
});

// TC-09: Add product to cart
test('Verify user can add product to cart', async ({ inventoryPage, page }) => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');

    const backpack = page.locator('.inventory_item')
        .filter({ hasText: 'Sauce Labs Backpack' });

    await expect(backpack.locator('button')).toHaveText('Remove');
});

// TC-10: Verify cart badge
test('Verify cart badge after adding product', async ({ inventoryPage, page }) => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');

    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});