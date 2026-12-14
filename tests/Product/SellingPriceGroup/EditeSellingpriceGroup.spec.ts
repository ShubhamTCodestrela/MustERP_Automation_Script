import { test, expect } from '@playwright/test';

test('Edite SEP test', async ({ page }) => {
  await page.goto('https://www.musterp.com/login');
  await page.getByRole('textbox', { name: 'USERNAME' }).click();
  await page.getByRole('textbox', { name: 'USERNAME' }).fill('shubmusterp@yopmail.com');
  await page.getByRole('textbox', { name: 'PASSWORD' }).click();
  await page.getByRole('textbox', { name: 'PASSWORD' }).fill('1234567890');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('button', { name: 'End tour' }).click();

  await page.getByRole('link', { name: 'Products', description: 'Products' }).click();
  await page.getByRole('link', { name: 'Selling Price Group' }).click();
  await page.getByRole('button', { name: 'Edit' }).first().click();
  await page.getByRole('textbox', { name: 'Name:' }).dblclick();
  const UniqueSellingPriceEditeName = `AddTest-Selling-Price-Group ${Math.random().toString(36).substring(2, 8)}`;

  await page.getByRole('textbox', { name: 'Name:' }).fill(UniqueSellingPriceEditeName);
  await page.getByRole('textbox', { name: 'Description:' }).click();

  await page.getByRole('textbox', { name: 'Description:' }).fill('Test Description');
  await page.getByRole('button', { name: 'Update' }).click();
  await page.getByRole('searchbox', { name: 'Search Selling Price Groups' }).click();
  await page.getByRole('searchbox', { name: 'Search Selling Price Groups' }).fill(UniqueSellingPriceEditeName);

  await expect(page.getByText(UniqueSellingPriceEditeName)).toBeVisible();
  await page.screenshot({ path: `SSSellingPriceGroup/${UniqueSellingPriceEditeName}.png`, fullPage: true });
   
});