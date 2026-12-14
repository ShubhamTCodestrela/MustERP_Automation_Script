import { test, expect } from '@playwright/test';

test('Add or edite product test', async ({ page }) => {
  test.setTimeout(60000)
  await page.goto('https://www.musterp.com/login');
  await page.getByRole('textbox', { name: 'USERNAME' }).fill('shubmusterp@yopmail.com');
  await page.getByRole('textbox', { name: 'PASSWORD' }).click();
  await page.getByRole('textbox', { name: 'PASSWORD' }).fill('1234567890');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('button', { name: 'End tour' }).click();
  await page.getByRole('link', { name: 'Products', description: 'Products' }).click();
  await page.getByRole('link', { name: 'List Products' }).click();

  await expect(page.getByRole('button', {name: 'Actions Toggle Dropdown'}).first()).toBeVisible()

  const actionButtons = page.getByRole('button', {name: 'Actions Toggle Dropdown'});
  // Check the number of available action buttons
  const count = await actionButtons.count();
  console.log(`Total Action buttons available: ${count}`);

  if (count > 0) {
      // Generate a random index
      const randomIndex = Math.floor(Math.random() * count);

      console.log(`Clicking Action button at index: ${randomIndex}`);

      // Click a randomly selected action button
      await actionButtons.nth(randomIndex).click();
  } else {
      console.log('No Action buttons available');
  }

  await page.getByRole('link', { name: 'Add or edit opening stock' }).click();
  await page.locator('//input[@class="form-control input-sm input_number purchase_quantity input_quantity"]').click();
  const randomQuantity = Math.floor(Math.random() * (100 - 10 + 1)) + 10;
  await page.locator('//input[@class="form-control input-sm input_number purchase_quantity input_quantity"]').fill(`${randomQuantity}`);
  await page.locator('//input[@class="form-control input-sm input_number unit_price"]').click();
  const randomAmount = (Math.floor(Math.random() * 90) + 1) * 10;
  await page.locator('//input[@class="form-control input-sm input_number unit_price"]').fill(`${randomAmount}`);
  // await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('button', { name: 'Save' }).click();
});