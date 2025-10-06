const { expect } = require("@playwright/test");

class FavoritesPage {
  constructor(page) {
    this.page = page;
  }
  getPageTitle() {
    return this.page.locator('[data-test="page-title"]');
  }
  getProductName(productName) {
    return this.page.locator(`img[alt="${productName}"]`);
  }
  getDeleteButton() {
    return this.page.locator('[data-test="delete"]');
  }
  getEmptyFavoritesMessage() {
    return this.page.locator(".col");
  }
}
module.exports = { FavoritesPage };
