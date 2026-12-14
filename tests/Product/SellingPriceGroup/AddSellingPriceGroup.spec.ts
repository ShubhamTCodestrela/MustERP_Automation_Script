import { test, expect } from '@playwright/test';

test(' Add SEP test', async ({ page }) => {
  await page.goto('https://www.musterp.com/login');
  await page.getByRole('textbox', { name: 'USERNAME' }).click();
  await page.getByRole('textbox', { name: 'USERNAME' }).fill('shubmusterp@yopmail.com');
  await page.getByRole('textbox', { name: 'PASSWORD' }).click();
  await page.getByRole('textbox', { name: 'PASSWORD' }).fill('1234567890');
  await page.getByRole('button', { name: 'Login' }).click();

  await page.getByRole('button', { name: 'End tour' }).click();
  await page.getByRole('link', { name: 'Products', description: 'Products' }).click();
  await page.getByRole('link', { name: 'Selling Price Group' }).click();
  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByRole('textbox', { name: 'Name:' }).click();
  const UniqueSellingPriceName = `AddTest-Selling-Price-Group ${Math.random().toString(36).substring(2, 8)}`;

  await page.getByRole('textbox', { name: 'Name:' }).fill(UniqueSellingPriceName);
  await page.getByRole('textbox', { name: 'Description:' }).click();
  await page.getByRole('textbox', { name: 'Description:' }).fill('dweffwfwfwefwef fwfwfwe');
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('searchbox', { name: 'Search Selling Price Groups' }).click();
  await page.getByRole('searchbox', { name: 'Search Selling Price Groups' }).fill(UniqueSellingPriceName);

   await expect(page.getByText(UniqueSellingPriceName)).toBeVisible();
   await page.screenshot({ path: `SSSellingPriceGroup/${UniqueSellingPriceName}.png`, fullPage: true });
   
});