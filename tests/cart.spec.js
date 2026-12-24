
const { test, expect } = require('@playwright/test');

test('TC-CART-001: Add a product to the shopping cart', async ({ page }) => {
  // Open the website
  await page.goto('/#/');

  // Select the first product
  await page.locator('[data-test="product-1"]').click();

  // Add the product to the cart
  await page.locator('[data-test="add-to-cart"]').click();

  // Navigate to the cart
  await page.locator('[data-test="nav-cart"]').click();

  // Verify that the product appears in the cart
  await expect(page.locator('[data-test="product-title"]')).toBeVisible();

});

test('TC-CART-002: Update product quantity in the cart', async ({ page }) => {
  // Open the website
  await page.goto('/#/');

  // Select the second product
  await page.locator('[data-test="product-2"]').click();

  // Add the product to the cart
  await page.locator('[data-test="add-to-cart"]').click();

  // Navigate to the cart
  await page.locator('[data-test="nav-cart"]').click();

  // Change the product quantity to 2
  const quantityField = page.locator('[data-test="product-quantity"]');

  await quantityField.fill('2');
  await quantityField.press('Enter');

  // Verify that the quantity was updated
  await expect(quantityField).toHaveValue('2');
});

test('TC-CART-003: Verify product subtotal calculation', async ({ page }) => {
  // Open the website
  await page.goto('/#/');

  // Select the third product
  await page.locator('[data-test="product-3"]').click();

  // Add the product to the cart
  await page.locator('[data-test="add-to-cart"]').click();

  // Navigate to the cart
  await page.locator('[data-test="nav-cart"]').click();

  // Read the product price
  const priceText = await page.locator('[data-test="product-price"]').innerText();

  // Read the product quantity
  const quantityText = await page.locator('[data-test="product-quantity"]').inputValue();

  // Read the displayed subtotal
  const subtotalText = await page.locator('[data-test="line-price"]').innerText();

  // Convert the values into numbers
  const price = Number(priceText.replace(/[^0-9.]/g, ''));
  const quantity = Number(quantityText);
  const displayedSubtotal = Number(subtotalText.replace(/[^0-9.]/g, ''));

  // Calculate the expected subtotal
  const expectedSubtotal = Math.round(price * quantity * 100) / 100;

  // Verify that the displayed subtotal is correct
  expect(displayedSubtotal).toBe(expectedSubtotal);
});

test('TC-CART-004: Remove a product from the cart', async ({ page }) => {
  // Open the website
  await page.goto('/#/');

  // Select the fifth product
  await page.locator('[data-test="product-5"]').click();

  // Add the product to the cart
  await page.locator('[data-test="add-to-cart"]').click();

  // Navigate to the cart
  await page.locator('[data-test="nav-cart"]').click();

  // Identify the product and delete button
  const productTitle = page.locator('[data-test="product-title"]');
  const deleteButton = page.locator('.btn.btn-danger');

  // Verify that the product is initially visible
  await expect(productTitle).toBeVisible();

  // Click the delete button
  await deleteButton.click();

  // Verify that the product has been removed
  await expect(productTitle).not.toBeVisible();
});

test.skip('TC-CART-005: Prevent successful payment with an empty cart', async ({ page }) => {  // Open the website
  await page.goto('/#/');

  // Add a product to the cart
  await page.locator('[data-test="product-3"]').click();
  await page.locator('[data-test="add-to-cart"]').click();

  // Navigate to the cart and set quantity to zero
  await page.locator('[data-test="nav-cart"]').click();

  const quantityField = page.locator('[data-test="product-quantity"]');
  await quantityField.fill('0');
  await quantityField.press('Enter');

  // Proceed to checkout
  await page.locator('[data-test="proceed-1"]').click();

  // Log in using the assignment's test credentials
await page.locator('[data-test="email"]').fill(process.env.TEST_CUSTOMER_EMAIL);
await page.locator('[data-test="password"]').fill(process.env.TEST_CUSTOMER_PASSWORD);
await page.locator('[data-test="login-submit"]').click();

  // Continue through checkout
  await page.locator('[data-test="proceed-2"]').click();

  // Enter test address information
  await page.locator('[data-test="state"]').fill('test');
  await page.locator('[data-test="proceed-3"]').click();

  // Enter dummy bank transfer information
  await page.locator('[data-test="account-name"]').fill('test');
  await page.locator('[data-test="account-number"]').fill('test');
  await page.locator('[data-test="payment-method"]').selectOption('2: Bank Transfer');

  // Submit the final checkout step
  await page.locator('[data-test="finish"]').click();

  // Verify that successful payment is NOT reported
  await expect(
    page.getByText('Payment was successful', { exact: true })
  ).not.toBeVisible();
});

test('TC-RENTAL-001: Add an excavator rental with a duration of 4', async ({ page }) => {
  await page.goto('/#/');

  await page.locator('[data-test="nav-categories"]').click();
  await page.locator('[data-test="nav-rentals"]').click();
  await page.locator('[data-test="product-27"]').click();

const slider = page.getByRole('slider', { name: 'ngx-slider' });

// Focus the slider and increase its value from 1 to 4
await slider.focus();
await slider.press('ArrowRight');
await slider.press('ArrowRight');
await slider.press('ArrowRight');

// Verify the selected duration
await expect(slider).toHaveAttribute('aria-valuenow', '4');

  // Add the rental to the cart
  await page.locator('[data-test="add-to-cart"]').click();
  await page.locator('[data-test="nav-cart"]').click();

  // Verify the cart quantity
  const quantityField = page.locator('[data-test="product-quantity"]');
  await expect(quantityField).toHaveValue('4');
});