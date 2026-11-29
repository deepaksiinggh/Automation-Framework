const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({

    // Location of test files
    testDir: './tests',

    // Maximum time for one test
    timeout: 30 * 1000,

    // Retry failed tests
    retries: 1,

    // Parallel execution
    workers: 2,

    // Test reports
    reporter: [
        ['list'],
        ['html', { open: 'never' }]
    ],

    // Shared browser configuration
    use: {

        // Base application URL
        baseURL: 'https://www.saucedemo.com',

        // Run without opening visible browser
        headless: true,

        // Capture screenshot on failure
        screenshot: 'only-on-failure',

        // Capture trace on failure
        trace: 'retain-on-failure',

        // Record video on failure
        video: 'retain-on-failure'
    }
});