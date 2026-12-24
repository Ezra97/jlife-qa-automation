# JLife QA Automation Assignment

## Project Overview

This project contains automated UI and API tests for the Practice Software Testing demo application.

The goal is to validate important shopping-cart and rental functionality, reproduce selected defects identified during manual testing, and demonstrate both positive and negative testing scenarios.

## Technologies Used

- **Language:** JavaScript
- **Automation Framework:** Playwright
- **Test Runner:** Playwright Test
- **Browser:** Google Chrome
- **API Testing:** Playwright APIRequestContext
- **Environment Variables:** dotenv

## Installation

### 1. Install dependencies

```bash
npm install
```

### 2. Install Playwright browsers

```bash
npx.cmd playwright install chromium
```

The project is configured to use the locally installed Google Chrome browser.

### 3. Configure test credentials

Create a `.env` file in the project root:

```text
TEST_CUSTOMER_EMAIL=your-test-email@example.com
TEST_CUSTOMER_PASSWORD=your-test-password
```

Replace the example values with valid test credentials.

Credentials are loaded through `dotenv` and are not hardcoded in the test files.

The `.env` file is excluded from version control.

## Running the Tests

Run the complete test suite:

```bash
npm test
```

The browser runs in headed mode, allowing test execution to be observed.

## Test Coverage

### UI Tests

| Test ID | Description | Expected Result |
|---|---|---|
| TC-CART-001 | Add a product to the cart | Product appears in the cart |
| TC-CART-002 | Update product quantity | Cart quantity updates correctly |
| TC-CART-003 | Verify cart subtotal calculation | Subtotal should reflect product price and quantity |
| TC-CART-004 | Remove a product from the cart | Product should be removed |
| TC-CART-005 | Prevent successful payment with an empty cart | Checkout should prevent payment |
| TC-RENTAL-001 | Select a rental duration of 4 | Rental duration is correctly selected and added to cart |

### API Tests

| Test ID | Description | Expected Result |
|---|---|---|
| TC-API-001 | Retrieve products using GET /products | API returns HTTP 200 and valid product data |
| TC-API-002 | Send an empty POST request to /carts | API returns HTTP 404 |

**API note:** The published API documentation does not list a `/carts` endpoint. TC-API-002 documents the observed 404 response as a negative API check; it is not being reported as a confirmed application defect.

## Current Test Results

The automation suite currently contains **8 tests**.

| Result | Count |
|---|---:|
| Passed | 5 |
| Failed (expected defect reproductions) | 2 |
| Skipped (login dependency) | 1 |
| **Total** | **8** |

### Passing Tests

- TC-CART-001: Add a product to the cart.
- TC-CART-002: Update product quantity.
- TC-RENTAL-001: Verify rental duration selection.
- TC-API-001: Retrieve products through the API.
- TC-API-002: Verify the response to an empty POST request to `/carts`.

### Expected Failures – Known Defect Reproductions

- **TC-CART-003:** The cart subtotal is incorrectly displayed as `$00.00`.
- **TC-CART-004:** The remove-product button does not successfully remove items from the cart.

These failures are intentional reproductions of defects identified during manual testing. They are not automation framework errors.

### Skipped Test

- **TC-CART-005:** Prevent successful payment with an empty cart.

This test is temporarily skipped because the provided demo-account credentials no longer appear to work.

The issue was previously reproduced manually during Part 1, when the application displayed a successful-payment message despite the cart being empty.

The test can be re-enabled once working credentials are available.

## Test Environment and Known Limitations

### Shared Demo Environment

The assignment uses a publicly accessible demo application with shared test data.

During testing, the provided customer credentials initially allowed access but later appeared to stop working.

The exact cause could not be confirmed.

As a result:

- Tests that do not require authentication can still run.
- Checkout-related automated testing is currently limited.
- TC-CART-005 is retained but skipped until valid credentials are available.
- The empty-cart payment issue was previously reproduced manually and documented in Part 1.

### Test Data and Security

- Test credentials are stored locally in `.env`.
- The `.env` file is excluded from version control.
- A `.env.example` file provides a template for configuring credentials.
- No real payment details or personal customer information are used.

## Future Automation Improvements

If additional development time were available, I would prioritize:

1. **Cross-browser testing:** Expand coverage to Chrome, Firefox, and Microsoft Edge.
2. **Checkout automation:** Restore and automate the complete checkout flow once valid test credentials are available.
3. **Additional negative scenarios:** Test invalid quantities, empty carts, and other cart validation scenarios.
4. **API coverage:** Expand API testing when documented cart endpoints and expected responses are available.
5. **Test-data isolation:** Improve test-data management to reduce interference from the shared demo environment.

## Conclusion

This project demonstrates practical UI and API automation using Playwright, including positive testing, negative testing, defect reproduction, and basic test-data management.

The automation results are documented transparently, distinguishing between expected failures caused by known application defects and tests temporarily blocked by the shared demo environment.