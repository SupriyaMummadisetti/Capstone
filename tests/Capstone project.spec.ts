import { test, expect } from '@playwright/test';



test('Verify store page loads', async ({ page }) => {
    await page.goto('https://practice.hackthestack.in');
    await page.locator('a[href="/dk/store"]').click();
    // Verify the page has title store
    await expect(page).toHaveTitle('Store | HackTheStack Practice Shop');
    await expect(page.locator('h1')).toHaveText('All products');
    // Verify the product grid is available with all the products listed

    await expect(page.locator('//ul[@data-testid="products-list"]')).toBeVisible();
    // Verify all the products are listed in the product grid
    const products = await page.locator('//ul[@data-testid="products-list"]/li').count();
    expect(products).toBeGreaterThan(0);


});



test('Verify all products are displayed', async ({ page }) => {
    await page.goto('https://practice.hackthestack.in');
    await page.locator('a[href="/dk/store"]').click();
    await page.waitForLoadState('networkidle');
    await page.waitForLoadState('domcontentloaded');

    // Verify 12 products are listed with image, name, price, and product link
    const productList = page.locator('//ul[@data-testid="products-list"]/li');
    const products = await productList.count();

    console.log(`Total products listed: ${products}`);

    expect(products).toBe(12);

    // Verify each product has an image, name, price, and product link
    for (let i = 1; i <= products; i++) {
        const product = productList.nth(i - 1);
        await expect(product.locator('img')).toBeVisible();
        // Verify the product has Name

        await expect(product.locator('[data-testid="product-title"]')).toBeVisible();
        // Verify the product has Price


        await expect(product.locator('[data-testid="price"]')).toBeVisible();
        // Verify the product has a link to the product details page

        await expect(product.locator('a.group')).toBeVisible();
        console.log(`Product ${i} has image, name, price, and product link`);
    }
});


test('Verify product card details', async ({ page }) => {
    await page.goto('https://practice.hackthestack.in');
    await page.locator('a[href="/dk/store"]').click();
    await page.locator('//a[@href="/dk/products/sweatshirt"]').click();
    await page.waitForLoadState('networkidle');
    await page.waitForLoadState('domcontentloaded');

    //Verify the product details page has title "Sweatshirt"
    await expect(page).toHaveTitle('Medusa Sweatshirt | HackTheStack Practice Shop | HackTheStack Practice Shop');
    await expect(page.locator('h2')).toHaveText('Medusa Sweatshirt');
    // Verify the product details page has the correct price
    await expect(page.locator('//span[text()="€55.00"]')).toBeVisible();

    //verify the product details page has a product image
    await expect(page.locator('//img[@alt="Product image 1"]')).toBeVisible();

}); 