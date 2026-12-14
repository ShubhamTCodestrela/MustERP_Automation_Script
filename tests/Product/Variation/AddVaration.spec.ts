import { test, expect } from '@playwright/test';

test('Add Varation test', async ({ page }) => {
  await page.goto('https://www.musterp.com/login');
  await page.getByRole('textbox', { name: 'USERNAME' }).fill('shubmusterp@yopmail.com');
  await page.getByRole('textbox', { name: 'PASSWORD' }).click();
  await page.getByRole('textbox', { name: 'PASSWORD' }).fill('1234567890');
  await page.getByRole('button', { name: 'Login' }).click();
 
  await page.getByRole('button', { name: 'End tour' }).click();
  await page.getByRole('link', { name: 'Products', description: 'Products' }).click();
  await page.getByRole('link', { name: 'Variations' }).click();
  
  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByRole('textbox', { name: 'Variation Name:' }).click();
  const UniqueVAriationname = `AddTest-Variation-Name ${Math.random().toString(36).substring(2, 8)}`;

  await page.getByRole('textbox', { name: 'Variation Name:' }).fill(`${UniqueVAriationname}`);
  await page.getByRole('textbox', { name: 'Variation Values:' }).click();
  const UniqueVariationShortName = `AddTest-Variation-Name ${Math.random().toString(36).substring(2, 8)}`;
  await page.getByRole('textbox', { name: 'Variation Values:' }).fill(`${UniqueVariationShortName}`);
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('searchbox', { name: 'Search All Variations' }).click();
  await page.getByRole('searchbox', { name: 'Search All Variations' }).fill(`${UniqueVAriationname}`);
   await expect(page.getByText(UniqueVAriationname)).toBeVisible();
   await page.screenshot({ path: `SSVaration/${UniqueVAriationname}.png`, fullPage: true });
});