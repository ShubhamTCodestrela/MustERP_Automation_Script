import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  test.setTimeout(60000)
  await page.goto('https://www.musterp.com/');
  await page.getByRole('link', { name: 'Sign in' }).click();
  await page.getByRole('textbox', { name: 'USERNAME' }).click();
  await page.getByRole('textbox', { name: 'USERNAME' }).fill('shubmusterp@yopmail.com');
  await page.getByRole('textbox', { name: 'PASSWORD' }).click();
  await page.getByRole('textbox', { name: 'PASSWORD' }).fill('1234567890');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('button', { name: 'End tour' }).click();
  await page.getByRole('link', { name: 'Products', description: 'Products' }).click();
  await page.getByRole('link', { name: 'List Products' }).click();
  
// Locate the Products grid
const productGrid = page.getByRole('grid', { name: 'Products' });

// Get the first actual product row (skip header row)
const firstProductRow = productGrid.getByRole('row').filter({
  has: page.getByRole('gridcell')
}).first();

// Get product details by their actual column positions
const Productname = await firstProductRow.getByRole('gridcell').nth(3).innerText();
console.log("Product Name:", Productname);
const SkuValue = await firstProductRow.getByRole('gridcell').nth(7).innerText();
console.log("SKU:", SkuValue);
const CurrentStockvalue = await firstProductRow.getByRole('gridcell').nth(6).innerText();
console.log("Current Stock:", CurrentStockvalue);
  
  
  await page.getByRole('button', { name: 'Actions Toggle Dropdown' }).first().click();
  
  await page.getByRole('link', { name: 'View' }).click();
  
 const modal = page.locator('#view_product_modal');
await expect(modal).toBeVisible();

const modalDetails = await modal.innerText();

const skuMatch = modalDetails.match(/SKU:\s*(\d+)/i);

expect(skuMatch).not.toBeNull();

const modalSku = skuMatch![1];

console.log('Modal SKU:', modalSku);
console.log('List SKU:', SkuValue);

expect(modalSku).toBe(SkuValue.trim());;
  
  await page.locator('#view_product_modal').getByText('Close').click();
  console.log('view feature working properly');
  
});