const { Agent } = require("http");

class FavoritesPage {
  constructor(page) {
    this.page = page;
  }
  getPageTitle() {
    return this.page.locator('[data-test="page-title"]');
  }
  getProductName(productId) {
    return this.page.locator(
      `[data-test="favorite-${productId}"] [data-test="product-name"]`
    );
  }
}

module.exports = { FavoritesPage };
