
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

test('TC-API-002: Retrieve a specific product by ID', async () => {

  const apiContext = await request.newContext({
    baseURL: 'https://api-with-bugs.practicesoftwaretesting.com',
  });

  try {
    // Retrieve the product list
    const listResponse = await apiContext.get('/products');

    expect(listResponse.status()).toBe(200);

    const listData = await listResponse.json();
    const product = listData.data[0];

    // Retrieve the selected product by its ID
    const response = await apiContext.get(`/products/${product.id}`);

    expect(response.status()).toBe(200);

    const productData = await response.json();

    // Verify that the returned product matches the requested product
    expect(productData.id).toBe(product.id);
    expect(productData.name).toBe(product.name);
    expect(productData.price).toBe(product.price);

  } finally {
    await apiContext.dispose();
  }
});