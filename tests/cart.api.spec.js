
const { test, expect, request } = require('@playwright/test');

test('TC-API-001: Retrieve products and verify product information through the API', async () => {

  const apiContext = await request.newContext({
    baseURL: 'https://api-with-bugs.practicesoftwaretesting.com',
  });

  try {
    // Retrieve the product list
    const response = await apiContext.get('/products');

    expect(response.status()).toBe(200);

    const responseData = await response.json();

    // Verify that products were returned
    expect(responseData.data.length).toBeGreaterThan(0);

    // Verify the first product contains the expected information
    const product = responseData.data[0];

    expect(product.id).toBeTruthy();
    expect(product.name).toBeTruthy();
    expect(typeof product.price).toBe('number');

  } finally {
    await apiContext.dispose();
  }
});

test('TC-API-002: Verify unsupported cart creation endpoint returns 404', async () => {

  const apiContext = await request.newContext({
    baseURL: 'https://api-with-bugs.practicesoftwaretesting.com',
  });

  try {
    // Attempt to create a cart using the undocumented endpoint
    const response = await apiContext.post('/carts', {
      data: {},
    });

    // Verify that the endpoint is not available
    expect(response.status()).toBe(404);

  } finally {
    await apiContext.dispose();
  }
});