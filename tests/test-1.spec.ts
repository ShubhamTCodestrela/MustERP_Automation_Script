import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.musterp.com/login');
  await page.getByRole('textbox', { name: 'USERNAME' }).fill('shubmusterp@yopmail.com');
  await page.getByRole('textbox', { name: 'PASSWORD' }).click();
  await page.getByRole('textbox', { name: 'PASSWORD' }).fill('1234567890');
  await page.getByRole('button', { name: 'Login' }).click();
 
  await page.getByRole('button', { name: 'End tour' }).click();
  await page.getByRole('link', { name: 'Products', description: 'Products' }).click();
  await page.getByRole('link', { name: 'List Products' }).click();
  await page.getByRole('link', { name: 'Variations' }).click();
  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByRole('textbox', { name: 'Variation Name:' }).click();
  await page.getByRole('textbox', { name: 'Variation Name:' }).fill('Test VAriable');
  await page.getByRole('textbox', { name: 'Variation Values:' }).click();
  await page.getByRole('textbox', { name: 'Variation Values:' }).fill('Test V Value');
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByRole('searchbox', { name: 'Search All Variations' }).click();
  await page.getByRole('searchbox', { name: 'Search All Variations' }).fill('test v');
});