import { test, expect } from '@playwright/test';

test('Delet Product test', async ({ page }) => {
  await page.goto('https://www.musterp.com/login');
  await page.getByRole('textbox', { name: 'USERNAME' }).click();
  await page.getByRole('textbox', { name: 'USERNAME' }).fill('shubmusterp@yopmail.com');
  await page.getByRole('textbox', { name: 'PASSWORD' }).click();
  await page.getByRole('textbox', { name: 'PASSWORD' }).fill('1234567890');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('button', { name: 'End tour' }).click();
  await page.getByRole('link', { name: 'Products', exact: true }).click();
  // await page.getByRole('link', { name: 'Products', description: 'Products' }).click();
  await page.getByRole('link', { name: 'List Products' }).click();

  await expect(page.getByRole('button', { name: 'Actions Toggle Dropdown' }).first()).toBeVisible()
  const entryInfo = page.getByText(/Showing \d+ to \d+ of \d+ entries/);
  // 1. Capture count before adding product
  const beforeText = (await entryInfo.textContent())?.trim();


  await page.getByRole('button', { name: 'Actions Toggle Dropdown' }).first().click();
  await page.getByRole('link', { name: 'Delete' }).click();
  await page.getByRole('button', { name: 'OK' }).click();

   // 2. Wait for table records to finish loading on the Products page, then capture count
  await expect(page.getByText('Loading records…')).toBeHidden();
  await expect(entryInfo).toBeVisible();
  await page.waitForTimeout(1000)
  const afterText = (await entryInfo.textContent())?.trim();

  // 3. Compare before vs. after
  if (afterText && afterText !== beforeText) {
    console.log(`Product Deleted :- \n befor Product Deleted ${beforeText} and after ${afterText} `);
  } else {
    console.log(`Bug :-Product not Deleted or pagination feature not wokring :- \n  befor Product Delete ${beforeText} and after ${afterText} `);
  }
    
  // await page.getByRole('button', { name: 'OK' }).click();
});