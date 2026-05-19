const { test, expect } = require('@playwright/test');

test('Safora Contact Form Test', async ({ page }) => {

    // Open Safora Contact Page
    await page.goto('https://safora.se/en/contact.html');

    // Fill Name
    await page.locator('input[name="name"]')
        .fill('Dilhara');

    // Fill Email
    await page.locator('input[name="email"]')
        .fill('dilhara@gmail.com');

    // Fill Phone Number
    await page.locator('input[name="phone"]')
        .fill('0712345678');

    // Fill Message
    await page.locator('textarea[name="message"]')
        .fill('This is Playwright automation testing.');

    // Click Send Message Button
    await page.locator('button').click();

    // Wait few seconds
    await page.waitForTimeout(3000);

    console.log("Contact Form Submitted Successfully");
});