const { expect } = require("@playwright/test");

exports.itemCartPage = class ItemCart {
  constructor(page) {
    this.page = page;
  }

  getProductTitle() {
    return this.page.locator('[data-test="product-title"]');
  }
  getProductQuantity() {
    return this.page.locator('[data-test="product-quantity"]');
  }
  getProductPrice() {
    return this.page.locator('[data-test="product-price"]');
  }
  getItemTotal() {
    return this.page.locator('[data-test="line-price"]');
  }
  getCartTotal() {
    return this.page.locator('[data-test="cart-total"]');
  }
  getProceedToCheckoutButton() {
    return this.page.locator('[data-test="proceed-1"]');
  }
};
