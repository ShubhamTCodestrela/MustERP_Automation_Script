import { test, expect } from '@playwright/test';

test('Add Units test', async ({ page }) => {
  await page.goto('https://www.musterp.com/login');
  await page.getByRole('textbox', { name: 'USERNAME' }).click();
  await page.getByRole('textbox', { name: 'USERNAME' }).fill('shubmusterp@yopmail.com');
  await page.getByRole('textbox', { name: 'PASSWORD' }).click();
  await page.getByRole('textbox', { name: 'PASSWORD' }).fill('1234567890');
  await page.getByRole('button', { name: 'Login' }).click();

  await page.getByRole('button', { name: 'End tour' }).click();
  await page.getByRole('link', { name: 'Products', description: 'Products' }).click();
  await page.getByRole('link', { name: 'Units' }).click();
  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByRole('textbox', { name: 'Name:', exact: true }).click();
  const UniqueUnitName = `AddTest-Unite-Name${Math.random().toString(36).substring(2, 8)}`;
  await page.getByRole('textbox', { name: 'Name:', exact: true }).fill(UniqueUnitName);
  await page.getByRole('textbox', { name: 'Short Name:' }).click();
    const UniqueUnitShortName = `TUN ${Math.random().toString(36).substring(2, 8)}`;
  await page.getByRole('textbox', { name: 'Short Name:' }).fill(UniqueUnitShortName);
  await page.getByRole('combobox', { name: 'Allow Decimal:' }).click();
  // await page.locator('//li[@class="select2-results__option"]').first().click()

  const options = page.locator('//li[@class="select2-results__option"]');
  const optionCount = await options.count();
  console.log(`Total options available: ${optionCount}`);

  if (optionCount > 0) {
      const randomIndex = Math.floor(Math.random() * optionCount);
      await options.nth(randomIndex).click();
      console.log(`Option ${randomIndex + 1} selected successfully.`);
  } else {
      throw new Error('No options available to select!');
  }

  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('searchbox', { name: 'Search All your units' }).click();
  await page.getByRole('searchbox', { name: 'Search All your units' }).fill(UniqueUnitName);


   await expect(page.getByText(UniqueUnitName)).toBeVisible();
   await page.screenshot({ path: `SSUnites/${UniqueUnitName}.png`, fullPage: true });
   

  // await page.getByRole('searchbox', { name: 'Search All your units' }).fill('addtest');
});