import { test, expect, Page } from '@playwright/test';

async function getProductAddButton(page: Page, productName: string) {
  return page.locator(`text=${productName}`).locator('..').locator('..').getByRole('button', { name: '+' });
}

async function getProductRemoveButton(page: Page, productName: string) {
  return page.locator(`text=${productName}`).locator('..').locator('..').getByRole('button', { name: '−' });
}

test.describe('Acme Widget Basket', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display all three products', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Red Widget' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Green Widget' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Blue Widget' })).toBeVisible();
  });

  test('should show empty basket initially', async ({ page }) => {
    await expect(page.getByText('Your basket is empty')).toBeVisible();
  });

  test('should add product to basket', async ({ page }) => {
    const addButton = await getProductAddButton(page, 'Red Widget');
    await addButton.click();
    
    await expect(page.getByText('Subtotal (1 items)')).toBeVisible();
  });

  test('should remove product from basket', async ({ page }) => {
    const addButton = await getProductAddButton(page, 'Red Widget');
    const removeButton = await getProductRemoveButton(page, 'Red Widget');
    
    await addButton.click();
    await removeButton.click();
    
    await expect(page.getByText('Your basket is empty')).toBeVisible();
  });

  test('should clear all items from basket', async ({ page }) => {
    const addRed = await getProductAddButton(page, 'Red Widget');
    const addGreen = await getProductAddButton(page, 'Green Widget');
    
    await addRed.click();
    await addGreen.click();
    
    await page.getByRole('button', { name: 'Clear All' }).click();
    
    await expect(page.getByText('Your basket is empty')).toBeVisible();
  });

  test.describe('Example test cases from spec', () => {
    test('B01, G01 should total $37.85', async ({ page }) => {
      const addBlue = await getProductAddButton(page, 'Blue Widget');
      const addGreen = await getProductAddButton(page, 'Green Widget');
      
      await addBlue.click();
      await addGreen.click();
      
      await expect(page.getByText('$37.85')).toBeVisible();
    });

    test('R01, R01 should total $54.37', async ({ page }) => {
      const addRed = await getProductAddButton(page, 'Red Widget');
      
      await addRed.click();
      await addRed.click();
      
      await expect(page.getByText('$54.37')).toBeVisible();
    });

    test('R01, G01 should total $60.85', async ({ page }) => {
      const addRed = await getProductAddButton(page, 'Red Widget');
      const addGreen = await getProductAddButton(page, 'Green Widget');
      
      await addRed.click();
      await addGreen.click();
      
      await expect(page.getByText('$60.85')).toBeVisible();
    });

    test('B01, B01, R01, R01, R01 should total $98.27', async ({ page }) => {
      const addBlue = await getProductAddButton(page, 'Blue Widget');
      const addRed = await getProductAddButton(page, 'Red Widget');
      
      await addBlue.click();
      await addBlue.click();
      await addRed.click();
      await addRed.click();
      await addRed.click();
      
      await expect(page.getByText('$98.27')).toBeVisible();
    });
  });

  test.describe('Delivery costs', () => {
    test('should show $4.95 delivery for orders under $50', async ({ page }) => {
      const addBlue = await getProductAddButton(page, 'Blue Widget');
      await addBlue.click();
      
      await expect(page.locator('text=$4.95').first()).toBeVisible();
    });

    test('should show $2.95 delivery for orders between $50 and $90', async ({ page }) => {
      const addRed = await getProductAddButton(page, 'Red Widget');
      const addGreen = await getProductAddButton(page, 'Green Widget');
      
      await addRed.click();
      await addGreen.click();
      
      await expect(page.locator('text=$2.95').first()).toBeVisible();
    });

    test('should show FREE delivery for orders $90 or more', async ({ page }) => {
      const addRed = await getProductAddButton(page, 'Red Widget');
      const addGreen = await getProductAddButton(page, 'Green Widget');
      
      await addRed.click();
      await addRed.click();
      await addRed.click();
      await addGreen.click();
      
      await expect(page.getByText('FREE', { exact: true })).toBeVisible();
    });
  });

  test.describe('Discounts', () => {
    test('should apply half price discount on second red widget', async ({ page }) => {
      const addRed = await getProductAddButton(page, 'Red Widget');
      
      await addRed.click();
      await addRed.click();
      
      await expect(page.getByText('-$16.48')).toBeVisible();
    });
  });
});
