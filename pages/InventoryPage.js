const BasePage = require('./BasePage');

class InventoryPage extends BasePage {

    constructor(page) {
        super(page);

        // Locators
        this.pageTitle = page.locator('.title');
        this.productItems = page.locator('.inventory_item');
        this.productNames = page.locator('.inventory_item_name');
        this.productPrices = page.locator('.inventory_item_price');
        this.sortDropdown = page.locator('[data-test="product-sort-container"]');
        this.cartIcon = page.locator('.shopping_cart_link');
    }

    // Verify inventory page
    async getPageTitle() {
        return await this.getText(this.pageTitle);
    }

    // Get all product names
    async getAllProductNames() {
        return await this.productNames.allTextContents();
    }

    // Get product count
    async getProductCount() {
        return await this.productItems.count();
    }

    // Sort products
    async sortProducts(option) {
        await this.sortDropdown.selectOption(option);
    }

    // Add product to cart by name
    async addProductToCart(productName) {
        const product = this.page.locator('.inventory_item')
            .filter({ hasText: productName });

        await product.locator('button').click();
    }

    // Open shopping cart
    async openCart() {
        await this.cartIcon.click();
    }
}

module.exports = InventoryPage;