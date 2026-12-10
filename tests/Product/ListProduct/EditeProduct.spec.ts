import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  test.setTimeout(60000)
  //here we only edite the Product name 
  await page.goto('https://www.musterp.com/login');
  await page.getByRole('textbox', { name: 'USERNAME' }).click();
  await page.getByRole('textbox', { name: 'USERNAME' }).fill('shubmusterp@yopmail.com');
  await page.getByRole('textbox', { name: 'PASSWORD' }).click();
  await page.getByRole('textbox', { name: 'PASSWORD' }).fill('1234567890');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('button', { name: 'End tour' }).click();
  await page.getByRole('link', { name: 'Products', description: 'Products' }).click();
  await page.getByRole('link', { name: 'List Products' }).click();
  

  await page.getByRole('button', { name: 'Actions Toggle Dropdown' }).first().click();
  await page.getByRole('link', { name: 'Edit', exact: true }).click();
  await page.getByRole('textbox', { name: 'Product Name:' }).click();
  const UniqueEditedProductname = `Edited-Product Name ${Math.random().toString(36).substring(2, 8)}`;

  await page.getByRole('textbox', { name: 'Product Name:' }).fill(`${UniqueEditedProductname}`);
  await page.getByRole('textbox', { name: 'Enter Weight:' }).click();
  await page.getByRole('textbox', { name: 'Enter Weight:' }).fill('20');
  await page.getByRole('button', { name: 'Update' }).click();
  await page.getByRole('searchbox', { name: 'Search Products' }).click();
  const UniqueProductDescription = `Description Test-Product  ${Math.random().toString(36).substring(2, 8)}`;

  await page.getByRole('searchbox', { name: 'Search Products' }).fill(`${UniqueEditedProductname}`);
  await page.locator('//input[@class="form-control input-sm"]').waitFor();
  await page.waitForTimeout(2000)
  await page.screenshot({ path: `ProductSS/${UniqueEditedProductname}.png`, fullPage: true });
  // await page.locator('//input[@class="form-control input-sm"]').fill(UniqueEditedProductname)


});