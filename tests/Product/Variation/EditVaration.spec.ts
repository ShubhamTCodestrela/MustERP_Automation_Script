import { test, expect } from '@playwright/test';

test('Edite Varation test', async ({ page }) => {
  await page.goto('https://www.musterp.com/login');
  await page.getByRole('textbox', { name: 'USERNAME' }).click();
  await page.getByRole('textbox', { name: 'USERNAME' }).fill('shubmusterp@yopmail.com');
  await page.getByRole('textbox', { name: 'PASSWORD' }).click();
  await page.getByRole('textbox', { name: 'PASSWORD' }).fill('1234567890');
  await page.getByRole('button', { name: 'Login' }).click();

  await page.getByRole('button', { name: 'End tour' }).click();
  await page.getByRole('link', { name: 'Products', description: 'Products' }).click();
  await page.getByRole('link', { name: 'Variations' }).click();
  await expect(page.getByRole('button', { name: 'Edit' }).first()).toBeVisible()
  const editButtons = page.getByRole('button', { name: 'Edit' });
  // Check the number of Edit buttons
  const count = await editButtons.count();
  console.log(`Total Edit buttons available: ${count}`);
  if (count > 0) {
      // Generate random index
      const randomIndex = Math.floor(Math.random() * count);
      console.log(`Clicking Edit button at index: ${randomIndex}`);

      // Click randomly selected Edit button
      await editButtons.nth(randomIndex).click();
    } else {
        console.log('No Edit buttons available');
    }

  await page.getByRole('textbox', { name: 'Variation Name:' }).click();
  const UniqueEdtiedVAriationname = `Test-Edited-Variation-Name ${Math.random().toString(36).substring(2, 8)}`;
  await page.getByRole('textbox', { name: 'Variation Name:' }).fill(`${UniqueEdtiedVAriationname}`);
  await page.getByRole('textbox', { name: 'Variation Values:' }).click();
    const UniqueEdtiedVAriationShortName = `TV- ${Math.random().toString(36).substring(2, 8)}`;
  await page.getByRole('textbox', { name: 'Variation Values:' }).fill(`${UniqueEdtiedVAriationShortName}`);
  await page.getByRole('button', { name: 'Update' }).click();
  await page.getByRole('searchbox', { name: 'Search All Variations' }).click();
  await page.getByRole('searchbox', { name: 'Search All Variations' }).fill(UniqueEdtiedVAriationname);
   await expect(page.getByText(UniqueEdtiedVAriationname)).toBeVisible();
   await page.screenshot({ path: `SSVaration/${UniqueEdtiedVAriationname}.png`, fullPage: true });
});