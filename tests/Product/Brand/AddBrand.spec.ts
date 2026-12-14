import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.musterp.com/login');
  await page.getByRole('textbox', { name: 'USERNAME' }).click();
  await page.getByRole('textbox', { name: 'USERNAME' }).fill('shubmusterp@yopmail.com');
  await page.getByRole('textbox', { name: 'PASSWORD' }).click();
  await page.getByRole('textbox', { name: 'PASSWORD' }).fill('1234567890');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('button', { name: 'End tour' }).click();

  
  await page.getByRole('link', { name: 'Products', description: 'Products' }).click();
  await page.getByRole('link', { name: 'Brands' }).click();
  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByRole('textbox', { name: 'Name:' }).click();
  const UniqueBrandName = `AddBrandName ${Math.random().toString(36).substring(2, 8)}`;

  await page.getByRole('textbox', { name: 'Name:' }).fill(UniqueBrandName);
  await page.getByRole('textbox', { name: 'Description:' }).click();
  await page.getByRole('textbox', { name: 'Description:' }).fill('wfds sdfwdfvc sdvdv sddcdf');
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('searchbox', { name: 'Search Brands' }).click();
  await page.getByRole('searchbox', { name: 'Search Brands' }).fill(UniqueBrandName);

   await expect(page.getByText(UniqueBrandName)).toBeVisible();
   await page.screenshot({ path: `SSBrand/${UniqueBrandName}.png`, fullPage: true });
   
});