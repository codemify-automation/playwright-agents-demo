# Codemify Store - Critical User Workflows Test Plan

## Application Overview

The Codemify Store is an e-commerce demo application that allows users to browse products, manage a shopping cart, and complete checkout with shipping and payment information. The application includes user authentication with multiple user types (standard and locked out users). This test plan covers the most critical user workflows to ensure core functionality works correctly.

## Test Scenarios

### 1. Authentication

**Seed:** `tests/seed.spec.ts`

#### 1.1. Successful login with standard user

**File:** `tests/authentication/successful-login.spec.ts`

**Steps:**
  1. Navigate to the application login page
  2. Enter 'standard_user' in the Username field
  3. Enter 'my_secret_code' in the Password field
  4. Click the Login button

**Expected Results:**
  - User is redirected to the Products page
  - Navigation bar displays Products, Cart, and Logout buttons
  - Page heading shows 'Products'
  - Product list is visible with multiple items

#### 1.2. Failed login with locked out user

**File:** `tests/authentication/locked-out-user.spec.ts`

**Steps:**
  1. Navigate to the application login page
  2. Enter 'locked_out_user' in the Username field
  3. Enter 'my_secret_code' in the Password field
  4. Click the Login button

**Expected Results:**
  - User remains on the login page
  - Error message is displayed: 'Sorry, this user has been locked out.'
  - Username and Password fields retain entered values
  - Login button remains enabled

#### 1.3. Failed login with invalid credentials

**File:** `tests/authentication/invalid-credentials.spec.ts`

**Steps:**
  1. Navigate to the application login page
  2. Enter 'invalid_user' in the Username field
  3. Enter 'wrong_password' in the Password field
  4. Click the Login button

**Expected Results:**
  - User remains on the login page
  - Error message is displayed: 'Username and password do not match any user in this service'
  - Login form remains accessible
  - No navigation to products page occurs

#### 1.4. Successful logout

**File:** `tests/authentication/logout.spec.ts`

**Steps:**
  1. Login with valid credentials (standard_user)
  2. Verify user is on the Products page
  3. Click the Logout button in the navigation bar

**Expected Results:**
  - User is redirected to the login page
  - Login form is displayed
  - Navigation bar with Products/Cart/Logout is no longer visible
  - Username and Password fields are empty

#### 1.5. Login with empty credentials

**File:** `tests/authentication/empty-credentials.spec.ts`

**Steps:**
  1. Navigate to the application login page
  2. Leave Username field empty
  3. Leave Password field empty
  4. Click the Login button

**Expected Results:**
  - User remains on the login page
  - Appropriate validation message is displayed
  - No access to authenticated pages is granted

### 2. Product Browsing

**Seed:** `tests/seed.spec.ts`

#### 2.1. View all products on products page

**File:** `tests/products/view-all-products.spec.ts`

**Steps:**
  1. Login with standard_user credentials
  2. Observe the products list on the main page

**Expected Results:**
  - Products page heading is displayed
  - 6 products are shown (Codemify Backpack, Bike Light, Bolt T-Shirt, Fleece Jacket, Onesie, Test.allTheThings() T-Shirt)
  - Each product displays an image, name, description, and price
  - Each product has an 'Add to Cart' button
  - Product count shows '6 items'

#### 2.2. Navigate to products page from cart

**File:** `tests/products/navigate-from-cart.spec.ts`

**Steps:**
  1. Login with standard_user credentials
  2. Click on the Cart button in navigation
  3. Click on the Products button in navigation

**Expected Results:**
  - User is navigated to the Products page
  - All products are displayed
  - Products button in navigation appears active/selected

#### 2.3. Return to products from empty cart

**File:** `tests/products/return-from-empty-cart.spec.ts`

**Steps:**
  1. Login with standard_user credentials
  2. Click on the Cart button (with empty cart)
  3. Click the 'Continue Shopping' button

**Expected Results:**
  - User is redirected to the Products page
  - All products are displayed and available for purchase

### 3. Shopping Cart Management

**Seed:** `tests/seed.spec.ts`

#### 3.1. Add single product to cart

**File:** `tests/cart/add-single-product.spec.ts`

**Steps:**
  1. Login with standard_user credentials
  2. Click 'Add to Cart' button for Codemify Backpack
  3. Observe the Cart button in the navigation bar

**Expected Results:**
  - Cart button displays badge with number '1'
  - Add to Cart button for Codemify Backpack changes state (appears active/pressed)
  - Cart counter increments from empty to 1

#### 3.2. Add multiple different products to cart

**File:** `tests/cart/add-multiple-products.spec.ts`

**Steps:**
  1. Login with standard_user credentials
  2. Click 'Add to Cart' for Codemify Backpack
  3. Click 'Add to Cart' for Codemify Bike Light
  4. Click 'Add to Cart' for Codemify Bolt T-Shirt
  5. Observe the Cart badge

**Expected Results:**
  - Cart badge shows '3'
  - All three Add to Cart buttons show active state
  - Cart counter accurately reflects number of items added

#### 3.3. View cart with items

**File:** `tests/cart/view-cart-with-items.spec.ts`

**Steps:**
  1. Login with standard_user credentials
  2. Add Codemify Backpack to cart
  3. Add Codemify Bike Light to cart
  4. Click the Cart button

**Expected Results:**
  - Cart page displays heading 'Your Shopping Cart'
  - Both products are listed with images, names, descriptions
  - Each item shows price calculation: '$29.99 × 1 = $29.99' and '$9.99 × 1 = $9.99'
  - Each item has quantity controls (-, quantity, +) and Remove button
  - Total is calculated and displayed: '$39.98'
  - Continue Shopping and Proceed to Checkout buttons are visible

#### 3.4. Increase product quantity in cart

**File:** `tests/cart/increase-quantity.spec.ts`

**Steps:**
  1. Login with standard_user credentials
  2. Add Codemify Backpack to cart
  3. Navigate to Cart page
  4. Click the '+' button for Codemify Backpack
  5. Observe quantity and total

**Expected Results:**
  - Quantity display changes from '1' to '2'
  - Item price calculation updates to '$29.99 × 2 = $59.98'
  - Cart badge in navigation updates to '2'
  - Total price updates to '$59.98'
  - Plus button appears active/pressed momentarily

#### 3.5. Decrease product quantity in cart

**File:** `tests/cart/decrease-quantity.spec.ts`

**Steps:**
  1. Login with standard_user credentials
  2. Add Codemify Backpack to cart
  3. Navigate to Cart page
  4. Click '+' button to increase quantity to 2
  5. Click the '-' button once
  6. Observe quantity and total

**Expected Results:**
  - Quantity display changes from '2' back to '1'
  - Item price calculation updates to '$29.99 × 1 = $29.99'
  - Cart badge updates to '1'
  - Total price updates to '$29.99'
  - Minus button appears active/pressed momentarily

#### 3.6. Remove product by decreasing quantity to zero

**File:** `tests/cart/decrease-to-zero.spec.ts`

**Steps:**
  1. Login with standard_user credentials
  2. Add Codemify Backpack to cart (quantity 1)
  3. Navigate to Cart page
  4. Click the '-' button to decrease quantity to 0

**Expected Results:**
  - Product is removed from cart
  - Cart displays empty state message: 'Your cart is empty'
  - Cart badge in navigation no longer shows a number
  - Only 'Continue Shopping' button is visible
  - Total price section is not displayed

#### 3.7. Remove product using Remove button

**File:** `tests/cart/remove-product.spec.ts`

**Steps:**
  1. Login with standard_user credentials
  2. Add Codemify Backpack and Codemify Bike Light to cart
  3. Navigate to Cart page
  4. Click the 'Remove' button for Codemify Bike Light

**Expected Results:**
  - Codemify Bike Light is removed from the cart
  - Cart still displays Codemify Backpack
  - Cart badge updates to '1'
  - Total updates to '$29.99'
  - Removed item no longer appears in the cart list

#### 3.8. View empty cart

**File:** `tests/cart/view-empty-cart.spec.ts`

**Steps:**
  1. Login with standard_user credentials
  2. Click the Cart button without adding any products

**Expected Results:**
  - Cart page displays 'Your Shopping Cart' heading
  - Empty state message is shown: 'Your cart is empty'
  - Continue Shopping button is displayed
  - Proceed to Checkout button is not visible
  - No product list or total is displayed

#### 3.9. Multiple quantity increases for accuracy

**File:** `tests/cart/multiple-quantity-increases.spec.ts`

**Steps:**
  1. Login with standard_user credentials
  2. Add Codemify Backpack to cart
  3. Navigate to Cart page
  4. Click '+' button 5 times
  5. Observe quantity and price calculations

**Expected Results:**
  - Quantity displays '6'
  - Cart badge shows '6'
  - Price calculation shows '$29.99 × 6 = $179.94'
  - Total price is '$179.94'
  - All calculations are accurate

### 4. Checkout Process

**Seed:** `tests/seed.spec.ts`

#### 4.1. Navigate to checkout with items in cart

**File:** `tests/checkout/navigate-to-checkout.spec.ts`

**Steps:**
  1. Login with standard_user credentials
  2. Add Codemify Backpack and Codemify Bike Light to cart
  3. Navigate to Cart page
  4. Click 'Proceed to Checkout' button

**Expected Results:**
  - User is redirected to Checkout page
  - Page displays 'Checkout' heading
  - Order Summary section shows both products with quantities and prices
  - Total is displayed as '$39.98'
  - Shipping Information form is displayed with all required fields
  - Payment Information form is displayed with all required fields
  - Cancel and Complete Order buttons are visible

#### 4.2. Complete checkout with valid information

**File:** `tests/checkout/complete-valid-checkout.spec.ts`

**Steps:**
  1. Login with standard_user and add products to cart
  2. Navigate to Checkout page
  3. Enter 'John' in First Name field
  4. Enter 'Doe' in Last Name field
  5. Enter 'john.doe@example.com' in Email field
  6. Enter '123 Main Street' in Address field
  7. Enter 'New York' in City field
  8. Enter 'NY' in State field
  9. Enter '10001' in Zip Code field
  10. Enter '4111111111111111' in Card Number field
  11. Enter '12/25' in Expiry Date field
  12. Enter '123' in CVV field
  13. Click 'Complete Order' button

**Expected Results:**
  - All form fields accept the entered data
  - No validation errors are displayed
  - Order is processed successfully
  - Confirmation message or success page is displayed
  - Cart is emptied after successful order

#### 4.3. Checkout form field validation

**File:** `tests/checkout/form-validation.spec.ts`

**Steps:**
  1. Login with standard_user and add products to cart
  2. Navigate to Checkout page
  3. Leave all fields empty
  4. Click 'Complete Order' button

**Expected Results:**
  - Validation errors are displayed for required fields
  - Form submission is prevented
  - User remains on checkout page
  - Error messages clearly indicate which fields are required

#### 4.4. Cancel checkout and return to cart

**File:** `tests/checkout/cancel-checkout.spec.ts`

**Steps:**
  1. Login with standard_user and add products to cart
  2. Navigate to Checkout page
  3. Click 'Cancel' button

**Expected Results:**
  - User is redirected back to the Cart page
  - Cart still contains all previously added items
  - No changes are made to cart contents
  - Cart total remains unchanged

#### 4.5. Checkout with invalid email format

**File:** `tests/checkout/invalid-email.spec.ts`

**Steps:**
  1. Login with standard_user and add products to cart
  2. Navigate to Checkout page
  3. Fill all fields with valid data except Email
  4. Enter 'invalid-email' in Email field
  5. Click 'Complete Order' button

**Expected Results:**
  - Email validation error is displayed
  - Form submission is prevented
  - Error message indicates proper email format is required
  - Other valid fields retain their values

#### 4.6. Checkout with invalid zip code format

**File:** `tests/checkout/invalid-zip-code.spec.ts`

**Steps:**
  1. Login with standard_user and add products to cart
  2. Navigate to Checkout page
  3. Fill all fields with valid data except Zip Code
  4. Enter 'ABC' in Zip Code field
  5. Click 'Complete Order' button

**Expected Results:**
  - Zip code validation error is displayed
  - Form submission is prevented
  - Error message indicates proper format (12345 or 12345-6789)
  - Other fields retain their values

#### 4.7. Checkout with invalid card number

**File:** `tests/checkout/invalid-card-number.spec.ts`

**Steps:**
  1. Login with standard_user and add products to cart
  2. Navigate to Checkout page
  3. Fill all fields with valid data except Card Number
  4. Enter '1234' in Card Number field
  5. Click 'Complete Order' button

**Expected Results:**
  - Card number validation error is displayed
  - Form submission is prevented
  - Error message indicates valid card number format is required
  - Other fields retain their values

#### 4.8. Checkout with past expiry date

**File:** `tests/checkout/expired-card.spec.ts`

**Steps:**
  1. Login with standard_user and add products to cart
  2. Navigate to Checkout page
  3. Fill all fields with valid data except Expiry Date
  4. Enter '01/20' (past date) in Expiry Date field
  5. Click 'Complete Order' button

**Expected Results:**
  - Expiry date validation error is displayed
  - Error message indicates card is expired
  - Form submission is prevented
  - User can correct the date

#### 4.9. Verify order summary accuracy

**File:** `tests/checkout/verify-order-summary.spec.ts`

**Steps:**
  1. Login with standard_user credentials
  2. Add Codemify Backpack (quantity 2) to cart
  3. Add Codemify Bike Light (quantity 1) to cart
  4. Navigate to Checkout page
  5. Observe the Order Summary section

**Expected Results:**
  - Order Summary displays 'Codemify Backpack × 2' with price '$59.98'
  - Order Summary displays 'Codemify Bike Light × 1' with price '$9.99'
  - Total is accurately calculated as '$69.97'
  - All product names and quantities match cart contents

### 5. End-to-End User Journey

**Seed:** `tests/seed.spec.ts`

#### 5.1. Complete shopping flow from login to order

**File:** `tests/e2e/complete-shopping-flow.spec.ts`

**Steps:**
  1. Navigate to the application
  2. Login with standard_user credentials
  3. Browse products on the Products page
  4. Add Codemify Backpack to cart
  5. Add Codemify Bolt T-Shirt to cart
  6. Click Cart button to view cart
  7. Verify cart contents and total
  8. Increase Codemify Backpack quantity to 2
  9. Click 'Proceed to Checkout'
  10. Fill in all shipping information fields
  11. Fill in all payment information fields
  12. Click 'Complete Order'
  13. Verify order success

**Expected Results:**
  - User successfully logs in and sees products
  - Products are added to cart with correct counts
  - Cart displays accurate items, quantities, and totals
  - Quantity changes are reflected in cart and total
  - Checkout page displays correct order summary
  - Form accepts all valid input
  - Order is successfully completed
  - User receives confirmation of order
  - Cart is cleared after successful order

#### 5.2. Browse, add, remove, and checkout flow

**File:** `tests/e2e/modify-cart-and-checkout.spec.ts`

**Steps:**
  1. Login with standard_user credentials
  2. Add 4 different products to cart
  3. Navigate to Cart
  4. Remove one product
  5. Decrease quantity of another product
  6. Increase quantity of a third product
  7. Verify updated total
  8. Proceed to checkout
  9. Complete checkout with valid information

**Expected Results:**
  - All cart operations work correctly
  - Cart total updates accurately after each operation
  - Checkout displays correct final order summary
  - Order completes successfully with modified cart

#### 5.3. Session persistence - logout and login

**File:** `tests/e2e/session-persistence.spec.ts`

**Steps:**
  1. Login with standard_user credentials
  2. Add products to cart
  3. Note the cart count
  4. Logout from the application
  5. Login again with standard_user credentials
  6. Check the cart

**Expected Results:**
  - After logout, user returns to login page
  - After re-login, user can access the application
  - Cart state behavior is documented (persisted or cleared)
  - No errors occur during logout/login cycle
