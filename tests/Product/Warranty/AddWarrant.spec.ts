import { test, expect } from '@playwright/test';

test('Add Warranty Test', async ({ page }) => {
  await page.goto('https://www.musterp.com/login');
  await page.getByRole('textbox', { name: 'USERNAME' }).click();
  await page.getByRole('textbox', { name: 'USERNAME' }).fill('shubmusterp@yopmail.com');
  await page.getByRole('textbox', { name: 'PASSWORD' }).click();
  await page.getByRole('textbox', { name: 'PASSWORD' }).fill('1234567890');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('button', { name: 'End tour' }).click();

  await page.getByRole('link', { name: 'Products', description: 'Products' }).click();
  await page.getByRole('link', { name: 'Warranties' }).click();
  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByRole('textbox', { name: 'Name:' }).click();

  const UniqueWarrantyName = `Add-Warrnaty ${Math.random().toString(36).substring(2, 8)}`;
  await page.getByRole('textbox', { name: 'Name:' }).fill(UniqueWarrantyName);
  await page.getByRole('textbox', { name: 'Description:' }).click();
  await page.getByRole('textbox', { name: 'Description:' }).fill(' Test Warranty Description');
  await page.getByRole('spinbutton', { name: 'Duration:' }).click();
  await page.getByRole('spinbutton', { name: 'Duration:' }).click();

const randomDuration = Math.floor(Math.random() * 91) + 10;
await page.getByRole('spinbutton', { name: 'Duration:' }).fill(randomDuration.toString());
console.log(`Random Duration selected: ${randomDuration}`); 

  await page.getByTitle('Please Select').click();
await expect( page.locator('//li[@class="select2-results__option"]').first()).toBeVisible()
  const ProductSelectButtons =  page.locator('//li[@class="select2-results__option"]')
  // Check the number of Edit buttons
  const count = await ProductSelectButtons.count();
  console.log(`Total option available: ${count}`);
  if (count > 0) {
      // Generate random index
      const randomIndex = Math.floor(Math.random() * count);
      console.log(`Clicking option at index: ${randomIndex}`);
      // Click randomly selected Edit button
      await ProductSelectButtons.nth(randomIndex).click();
  } else {
      console.log('No option available');
  }

  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('searchbox', { name: 'Search All Warranties' }).click();
  await page.getByRole('searchbox', { name: 'Search All Warranties' }).fill(UniqueWarrantyName);

   await expect(page.getByText(UniqueWarrantyName)).toBeVisible();
   await page.screenshot({ path: `SSWarranty/${UniqueWarrantyName}.png`, fullPage: true });
   
});