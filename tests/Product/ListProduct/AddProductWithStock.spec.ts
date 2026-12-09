
import { test, expect } from '@playwright/test';

test('Add Product', async ({ page }) => {
   test.setTimeout(60000);

  await page.goto('https://www.musterp.com/');
  // Verify homepage
  await expect(page).toHaveURL('https://www.musterp.com/');

  // Navigate to Sign in
  await page.getByRole('link', { name: 'Sign in' }).click();
  // Verify login page
  await expect(page.getByRole('textbox', { name: 'USERNAME' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'PASSWORD' })).toBeVisible();

  // Enter login credentials
  await page.getByRole('textbox', { name: 'USERNAME' }).fill('shubmusterp@yopmail.com');
  await page.getByRole('textbox', { name: 'PASSWORD' }).fill('1234567890');
  await page.getByRole('button', { name: 'Login' }).click();

  // Verify successful login
  await expect(page.getByRole('button', { name: 'End tour' })).toBeVisible();
  await page.getByRole('button', { name: 'End tour' }).click();

  // Navigate to Products
  await page.getByRole('link', { name: 'Products', description: 'Products' }).click();
  await expect(page.getByRole('link', { name: 'List Products' })).toBeVisible();
  await page.getByRole('link', { name: 'List Products' }).click();

  const entryInfo = page.getByText(/Showing \d+ to \d+ of \d+ entries/);

  // 1. Capture count before adding product
  const beforeText = (await entryInfo.textContent())?.trim();

  // Verify product listing page
  await expect(page.getByRole('link', { name: 'Add' })).toBeVisible();

  // Click Add Product
  await page.getByRole('link', { name: 'Add' }).click();

  // Verify Add Product form
  await expect(page.getByRole('textbox', { name: 'Product Name:' })).toBeVisible();

  // Enter product details
  const UniqueProductname = `AddTest-Product Name ${Math.random().toString(36).substring(2, 8)}`;
  await page.getByRole('textbox', { name: 'Product Name:' }).fill(UniqueProductname);
  // await expect(page.getByRole('textbox', { name: 'Product Name:' })).toHaveValue('Product Sample Name');

  //-------barcode dropdown -----------
  // await page.getByLabel('Barcode Type').click();
  // await page.locator('//li[@class="select2-results__option"]').first().click()
  await page.getByRole('combobox', { name: 'Barcode Type:' }).click();
  const Barcodeoptions = page.locator('//li[@class="select2-results__option"]');
  const Barcodecount = await Barcodeoptions.count();
  if (Barcodecount > 0) {
      const randomIndex = Math.floor(Math.random() * Barcodecount);
      await Barcodeoptions.nth(randomIndex).click();
  } else {
      console.log('No options available in Barcode Type dropdown');
  }

  //---------- unit dropdown -------------
  await page.getByRole('combobox', { name: 'Unit:' }).getByText('Please Select').click();
    const Unitoptions = page.locator('//li[@class="select2-results__option"]');
  const Unitcount = await Unitoptions.count();
  if (Unitcount > 0) {
      const randomIndex = Math.floor(Math.random() * Unitcount);
      await Unitoptions.nth(randomIndex).click();
  } else {
      console.log('No options available in Barcode Type dropdown');
  }
  //------------Brand Dropdown ------------
  await page.getByRole('combobox', { name: 'Brand:' }).click();
    const Brandoptions = page.locator('//li[@class="select2-results__option"]');
  const Brandcount = await Unitoptions.count();
  if (Brandcount > 0) {
      const randomIndex = Math.floor(Math.random() * Brandcount);
      await Brandoptions.nth(randomIndex).click();
  } else {
      console.log('No options available in Barcode Type dropdown');
  }

// ---------------- BUssiness location  ----------------------
  await page.getByRole('combobox', { name: 'Business Locations:' }).click()
   const BussinessLocationoptions = page.locator('//li[@class="select2-results__option"]');
    const BussinessLocationcount = await Unitoptions.count();
    if( BussinessLocationcount > 0) {
        const randomIndex = Math.floor(Math.random() * BussinessLocationcount);
        await BussinessLocationoptions.nth(randomIndex).click();
    } else {
        console.log('No options available in Barcode Type dropdown');
    }

  // -------- Selling price tax type -------------
  await page.getByRole('combobox', { name: 'Selling Price Tax Type:' }).click();
  const SellingpriceTaxTypeoptions = page.locator('//li[@class="select2-results__option"]');
    const SellingpriceTaxTypecount = await Unitoptions.count();
    if( SellingpriceTaxTypecount > 0) {
        const randomIndex = Math.floor(Math.random() * SellingpriceTaxTypecount);
        await SellingpriceTaxTypeoptions.nth(randomIndex).click();
    } else {
        console.log('No options available in Barcode Type dropdown');
    }

    const productDescription = page.getByRole('textbox', { name: 'Product Description:' });
    await productDescription.click()
    const productdescriptiontext =  `Product Description for testing i fill${Math.random().toString(36).substring(2, 8)}`;
    await productDescription.fill(productdescriptiontext)
    await page.getByRole('combobox', { name: 'Product Type:' }).click();

  // Enter pricing details
  let excTax  = Math.floor(Math.random() * (100 - 10 + 1)) + 10; // Always between 10 and 100
  await page.getByRole('textbox', { name: 'Exc. tax:' }).fill(`${excTax}`);

  await page.getByRole('textbox', { name: 'Inc. tax:' }).click();

  //Save product image
  const randomnumber = Math.floor(Math.random() * (100 - 10 + 1)) + 10;
  const imageUrl = `https://picsum.photos/seed/musterp-${randomnumber}/600/600`;

  const res = await page.request.get(imageUrl);
  const [fileChooser] = await Promise.all([
    page.waitForEvent('filechooser'),
    page.getByRole('button', { name: 'Choose images' }).click(),
  ]);

  await fileChooser.setFiles({
    name: `product-${randomnumber}.jpg`,
    mimeType: 'image/jpeg',
    buffer: await res.body(),
  });

  // Save product
    //   await page.getByRole('button', { name: 'Save', exact: true }).click();

   
    //click on the Add Opening Stock
    const saveAndAddOpeningStockButton = page.getByRole('button', { name: 'Save & Add Opening Stock' });
    await saveAndAddOpeningStockButton.click();

    //click on the remaining quantity 
    await page.locator('//input[@class="form-control input-sm input_number purchase_quantity input_quantity"]').click()
    let remainingStock = Math.floor(Math.random() * (100 - 10 + 1)) + 10; // Always between 10 and 100
    await page.locator('//input[@class="form-control input-sm input_number purchase_quantity input_quantity"]').fill(`${remainingStock}`)
    
    await page.locator('//input[@class="form-control input-sm input_number unit_price"]').click()
    let UnitePriceStock = Math.floor(Math.random() * (100 - 10 + 1)) + 10; // Always between 10 and 100
    await page.locator('//input[@class="form-control input-sm input_number unit_price"]').fill(`${UnitePriceStock}`)

    const saveButton = page.getByRole('button', { name: 'Save', exact: true });
    await saveButton.click();

    let StockValueFromColoumn = await page.locator('//span[@class="current_stock"]').first().innerText()
    console.log(StockValueFromColoumn)
    // console.log(typeof(StockValueFromColoumn))
    if (Number(StockValueFromColoumn) === Number(remainingStock)) {
        console.log("Cuttrent Stock Added successfully "+ `${StockValueFromColoumn}`);
    } else {
        console.log("Current Stock not visible in the Stock Coloumn :- Bug");
    }

    // let AfterAddStock = await page.locator('//span[@class="current_stock"]').first()




    // 2. Wait for table records to finish loading on the Products page, then capture count
    await expect(page.getByText('Loading records…')).toBeHidden();
    await expect(entryInfo).toBeVisible();
    const afterText = (await entryInfo.textContent())?.trim();
    // 3. Compare before vs. after
    if (afterText && afterText !== beforeText) {
        console.log(`product added :- \n befor Product added ${beforeText} and after ${afterText} `);
    } else {
        console.log(`product not added or pagination feature not wokring :- \n  befor Product added ${beforeText} and after ${afterText} `);
    }

  // Verify successful product creation
  await expect(page.getByText(UniqueProductname)).toBeVisible();
});

