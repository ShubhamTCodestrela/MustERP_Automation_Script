import { test, expect } from '@playwright/test';

test('Delete SEP test', async ({ page }) => {
  await page.goto('https://www.musterp.com/login');
  await page.getByRole('textbox', { name: 'USERNAME' }).click();
  await page.getByRole('textbox', { name: 'USERNAME' }).click();
  await page.getByRole('textbox', { name: 'USERNAME' }).fill('shubmusterp@yopmail.com');
  await page.getByRole('textbox', { name: 'PASSWORD' }).click();
  await page.getByRole('textbox', { name: 'PASSWORD' }).fill('1234567890');
  await page.getByRole('button', { name: 'Login' }).click();

  await page.getByRole('button', { name: 'End tour' }).click();

  await page.getByRole('link', { name: 'Products', description: 'Products' }).click();
  await page.getByRole('link', { name: 'Selling Price Group' }).click();
  
  const entryInfo = page.getByText(/Showing \d+ to \d+ of \d+ entries/);
  // 1. Capture count before adding product
  const beforeText = (await entryInfo.textContent())?.trim();

  await page.getByRole('button', { name: 'Delete' }).first().click();
  await page.locator('button').filter({ hasText: /^Delete$/ }).click();

    
     // 2. Wait for table records to finish loading on the Products page, then capture count
  await expect(page.getByText('Loading records…')).toBeHidden();
  await expect(entryInfo).toBeVisible();
  await page.waitForTimeout(1000)
  const afterText = (await entryInfo.textContent())?.trim();

  // 3. Compare before vs. after
  if (afterText && afterText !== beforeText) {
    console.log(`Varation Deleted :- \n befor Varaiton Deleted ${beforeText} and after ${afterText} `);
  } else {
    console.log(`Bug :-Vsration not Deleted or pagination feature not wokring :- \n  befor Varaiton Delete ${beforeText} and after ${afterText} `);
  }
    
  // await page.locator('button').filter({ hasText: /^Delete$/ }).click();

});