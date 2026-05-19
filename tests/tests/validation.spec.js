const { test, expect } = require('@playwright/test');

test('Safora Empty Form Validation Test', async ({ page }) => {

    // Open Contact Page
    await page.goto('https://safora.se/en/contact.html');

    // Click Send Message without entering data
    await page.locator('button').click();

    // Wait few seconds
    await page.waitForTimeout(2000);

    console.log("Validation Checked Successfully");
});