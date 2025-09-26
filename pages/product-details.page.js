const { expect } = require("@playwright/test");

class ProductDetailsPage {
  constructor(page) {
    this.page = page;
  }

  getProductName() {
    return this.page.locator('[data-test="product-name"]');
  }

  getProductDescription() {
    return this.page.locator('[data-test="product-description"]');
  }

  getProductPrice() {
    return this.page.locator('[data-test="unit-price"]');
  }

  getItemQuantity() {
    return this.page.locator('[data-test="quantity"]');
  }

  getDecreaseQuantityButton() {
    return this.page.locator('[data-test="decrease-quantity"]');
  }

  getIncreaseQuantityButton() {
    return this.page.locator('[data-test="increase-quantity"]');
  }
  getAddToCartButton() {
    return this.page.locator('[data-test="add-to-cart"]');
  }

  getAddToFavoritesButton() {
    return this.page.locator('[data-test="add-to-favorites"]');
  }

  getCartQuantity() {
    return this.page.locator('[data-test="cart-quantity"]');
  }

  getToastMessage() {
    return this.page.locator("#toast-container");
  }
}

module.exports = { ProductDetailsPage };
