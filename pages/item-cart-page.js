const { expect } = require("@playwright/test");

class ItemCartPage {
  constructor(page) {
    this.page = page;
  }

  navigateToItemCart() {
    return this.page.goto("https://practicesoftwaretesting.com/checkout");
  }

  getProductTitle() {
    return this.page.locator('[data-test="product-title"]');
  }

  getSpecificProductQuantity(productName) {
    return this.page
      .locator("tr", {
        has: this.page.locator("td", { hasText: productName }),
      })
      .locator('[data-test="product-quantity"]');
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

  getCartRows() {
    return this.page.locator("tbody tr");
  }

  getProceedToCheckoutButton() {
    return this.page.locator('[data-test="proceed-1"]');
  }
  getProductRow(productName) {
    return this.page.locator("tbody tr", {
      has: this.page.locator('[data-test="product-title"]', {
        hasText: productName,
      }),
    });
  }

  getDeleteButton(productName) {
    return this.page
      .locator("tbody tr", {
        has: this.page.locator('[data-test="product-title"]', {
          hasText: productName,
        }),
      })
      .locator(".btn.btn-danger");
  }

  getEmptyCartMessage() {
    return this.page.locator("p.ng-star-inserted");
  }

  getToastMessage() {
    return this.page.locator("#toast-container");
  }
}

module.exports = { ItemCartPage };
