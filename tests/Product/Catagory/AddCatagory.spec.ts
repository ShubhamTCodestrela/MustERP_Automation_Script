import { test, expect } from '@playwright/test';

test(' Add Catagory test', async ({ page }) => {
  await page.goto('https://www.musterp.com/login');
  await page.getByRole('textbox', { name: 'USERNAME' }).click();
  await page.getByRole('textbox', { name: 'USERNAME' }).fill('shubmusterp@yopmail.com');
  await page.getByRole('textbox', { name: 'PASSWORD' }).click();
  await page.getByRole('textbox', { name: 'PASSWORD' }).fill('1234567890');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('button', { name: 'End tour' }).click();

  await page.getByRole('link', { name: 'Products', description: 'Products' }).click();
  await page.getByRole('link', { name: 'Categories' }).click();
  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByRole('textbox', { name: 'Name:' }).click();
    const UniqueCatagoryName = `AddTest-Catagory-Name${Math.random().toString(36).substring(2, 8)}`;

  await page.getByRole('textbox', { name: 'Name:' }).fill(UniqueCatagoryName);
  await page.getByRole('textbox', { name: 'Category Code:' }).click();
    const UniqueCatagoryCode = `AddTestCatagoryCode${Math.random().toString(36).substring(2, 8)}`;

  await page.getByRole('textbox', { name: 'Category Code:' }).fill(UniqueCatagoryCode);
  await page.getByRole('textbox', { name: 'Description:' }).click();
  await page.getByRole('textbox', { name: 'Description:' }).fill('just Catagore Desctiption for testing ');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect( page.getByRole('searchbox', { name: 'Search Categories' })).toBeVisible()
  await page.getByRole('searchbox', { name: 'Search Categories' }).click();
  await page.getByRole('searchbox', { name: 'Search Categories' }).fill(UniqueCatagoryName);
  // await page.getByRole('searchbox', { name: 'Search Categories' }).fill('addcat');



   await expect(page.getByText(UniqueCatagoryName)).toBeVisible();
   await page.screenshot({ path: `SSCatagory/${UniqueCatagoryName}.png`, fullPage: true });
   

});