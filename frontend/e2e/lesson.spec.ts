import { test, expect } from '@playwright/test';

test.describe('Lesson Workflow', () => {
    // We assume the user is already logged in or we mock the auth state
    // For simplicity in this quick check, we'll try to access a public route or check the redirect

    test('should redirect to login if not authenticated', async ({ page }) => {
        await page.goto('http://localhost:3000/learner/dashboard');
        // Match /login not /auth/login
        await expect(page).toHaveURL(/.*login/);
    });

    // Since we haven't set up the full backend/database seeding for this test run,
    // we can't easily guarantee a working login flow without manual intervention or seeding.
    // However, verifying the redirect confirms the auth guard is working.

});
