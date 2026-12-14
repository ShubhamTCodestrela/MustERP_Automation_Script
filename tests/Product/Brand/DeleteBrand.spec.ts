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

  // await page.getByRole('button', { name: 'Delete' }).first().click();
 
  const entryInfo = page.getByText(/Showing \d+ to \d+ of \d+ entries/);
  // 1. Capture count before adding product
  const beforeText = (await entryInfo.textContent())?.trim();

  await expect(page.getByRole('button', { name: 'Delete' }).first()).toBeVisible()

  const DeleteButtons = page.getByRole('button', { name: 'Delete' })
  // Check the number of Edit buttons
  const count = await DeleteButtons.count();
  console.log(`Total Delete buttons available: ${count}`);
  if (count > 0) {
      // Generate random index
      const randomIndex = Math.floor(Math.random() * count);
      console.log(`Clicking Delete button at index: ${randomIndex}`);
      // Click randomly selected Edit button
      await DeleteButtons.nth(randomIndex).click();
    } else {
        console.log('No delete buttons available');
    }
  await page.getByRole('button', { name: 'OK' }).click();

     // 2. Wait for table records to finish loading on the Products page, then capture count
  await expect(page.getByText('Loading records…')).toBeHidden();
  await expect(entryInfo).toBeVisible();
  await page.waitForTimeout(1000)
  const afterText = (await entryInfo.textContent())?.trim();

  // 3. Compare before vs. after
  if (afterText && afterText !== beforeText) {
    console.log(`Brand Deleted :- \n befor Brand Deleted ${beforeText} and after ${afterText} `);
  } else {
    console.log(`Bug :-Brand not Deleted or pagination feature not wokring :- \n  befor Brand Delete ${beforeText} and after ${afterText} `);
  }









  // await page.getByRole('button', { name: 'OK' }).click();
  // await page.getByRole('button', { name: 'OK' }).click();
});