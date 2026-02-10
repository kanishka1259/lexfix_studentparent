import { test, expect } from '@playwright/test';

// Use a unique email for every test run to avoid conflicts
const uniqueId = Date.now();
const email = `test.learner.${uniqueId}@example.com`;
const password = 'Password123!';

test.describe('Authentication Flow', () => {

    test('should allow a new user to sign up as a parent', async ({ page }) => {
        await page.goto('http://localhost:3000/signup/parent');

        // Fill out the signup form
        await page.fill('input[name="firstName"]', 'Test');
        await page.fill('input[name="lastName"]', 'Parent');
        await page.fill('input[name="email"]', email);
        await page.fill('input[name="password"]', password);
        await page.fill('input[name="confirmPassword"]', password);

        // Check checkboxes
        await page.check('input[name="agreeToTerms"]');
        await page.check('input[name="agreeToPrivacy"]');

        // Submit
        await page.click('button:has-text("Create Account")');

        // Expect redirection to onboarding
        await expect(page).toHaveURL(/\/parent\/onboarding/);
    });

    test('should show login page', async ({ page }) => {
        await page.goto('http://localhost:3000/login');
        await expect(page.locator('h1')).toBeVisible();
        await expect(page.locator('input[type="email"]')).toBeVisible();
    });

});
