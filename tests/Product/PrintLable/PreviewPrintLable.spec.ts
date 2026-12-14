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
  await page.getByRole('link', { name: 'Print Labels' }).click();
  await page.getByTitle('Enter products name to print').click();
  
  // await page.locator('//li[@class="select2-results__option"]').first().click()    
  await expect( page.locator('//li[@class="select2-results__option"]').first()).toBeVisible()
  const ProductSelectButtons =  page.locator('//li[@class="select2-results__option"]')
  // Check the number of Edit buttons
  const count = await ProductSelectButtons.count();
  console.log(`Total Products available: ${count}`);
  if (count > 0) {
      // Generate random index
      const randomIndex = Math.floor(Math.random() * count);
      console.log(`Clicking Product button at index: ${randomIndex}`);
      // Click randomly selected Edit button
      await ProductSelectButtons.nth(randomIndex).click();
  } else {
      console.log('No Products available');
  }


  await page.getByRole('combobox', { name: 'Show Price:' }).click();
  await page.locator('//li[@class="select2-results__option"]').click()
  await page.locator('//select[@class="form-control"]').click();
  await expect( page.locator('//li[@class="select2-results__option"]').first()).toBeVisible()
  const LableButtons =  page.locator('//li[@class="select2-results__option"]')
  // Check the number of Edit buttons
  const count1 = await LableButtons.count();
  console.log(`Total Products available: ${count1}`);
  if (count1 > 0) {
      // Generate random index
      const randomIndex = Math.floor(Math.random() * count1);
      console.log(`Clicking Product button at index: ${randomIndex}`);
      // Click randomly selected Edit button
      await LableButtons.nth(randomIndex).click();
  } else {
      console.log('No Products available');
  }


    
    const Preview = `PrintLablePreview ${Math.random().toString(36).substring(2, 8)}`;

    
  // const page1Promise = page.waitForEvent('popup');
  // await page.getByRole('button', { name: 'Preview' }).click();
  // const page1 = await page1Promise;
  // const page1Promise = page.waitForEvent('popup');
  // await page.getByRole('button', { name: 'Preview' }).click();
  // const page1 = await page1Promise;
// Wait for the new tab and click the Print button
//  const Preview = `PrintLablePreview_${Math.random().toString(36).substring(2, 8)}`;

const [printPage] = await Promise.all([
    page.waitForEvent('popup'),
    page.getByRole('button', { name: 'Preview' }).click()
]);

// await printPage.waitForLoadState('domcontentloaded');

// await printPage.screenshot({
//     path: `SSPrintLable/${Preview}.png`,
//     fullPage: true
// });

console.log('Print preview page opened and screenshot captured.');
});