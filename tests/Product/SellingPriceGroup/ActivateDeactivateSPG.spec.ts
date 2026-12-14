import { test, expect } from '@playwright/test';

test('Activate SEPG test', async ({ page }) => {
  await page.goto('https://www.musterp.com/login');
  await page.getByRole('textbox', { name: 'USERNAME' }).click();
  await page.getByRole('textbox', { name: 'USERNAME' }).fill('shubmusterp@yopmail.com');
  await page.getByRole('textbox', { name: 'PASSWORD' }).click();
  await page.getByRole('textbox', { name: 'PASSWORD' }).fill('1234567890');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('button', { name: 'End tour' }).click();
  await page.getByRole('link', { name: 'Products', description: 'Products' }).click();
  await page.getByRole('link', { name: 'Selling Price Group' }).click();
  // await expect(page.getByRole('button', {name: 'Activate',exact: true}).first()).toBeVisible()
  await page.waitForTimeout(2000)
const activateButtons = page.getByRole('button', {
    name: 'Activate',
    exact: true
});

const deactivateButtons = page.getByRole('button', {
    name: 'Deactivate',
    exact: true
});

// Count available buttons
const activateCount = await activateButtons.count();
const deactivateCount = await deactivateButtons.count();

console.log(`Activate buttons: ${activateCount}`);
console.log(`Deactivate buttons: ${deactivateCount}`);

const totalButtons = activateCount + deactivateCount;

if (totalButtons === 0) {
    throw new Error('No Activate/Deactivate buttons found!');
}

// Randomly select one button from all available buttons
const randomIndex = Math.floor(Math.random() * totalButtons);

let selectedButton;
let expectedButton;

if (randomIndex < activateCount) {
    selectedButton = activateButtons.nth(randomIndex);
    expectedButton = 'Deactivate';
} else {
    selectedButton = deactivateButtons.nth(randomIndex - activateCount);
    expectedButton = 'Activate';
}

// Verify clickable and click
await expect(selectedButton).toBeVisible();
await expect(selectedButton).toBeEnabled();

await selectedButton.click();

// Verify state changed
await expect(
    page.getByRole('button', {
        name: expectedButton,
        exact: true
    })
).toBeVisible();

console.log(`Random button clicked successfully. Expected new state: ${expectedButton}`);

});