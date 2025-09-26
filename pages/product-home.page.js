const { expect } = require("@playwright/test");

exports.productHomePage = class ProductHome {
  constructor(page) {
    this.page = page;
    this.priceSliderMinHandle = page.locator(".ngx-slider-pointer-min");
    this.priceSliderMaxHandle = page.locator(".ngx-slider-pointer-max");
  }

  navigateToProducthome() {
    return this.page.goto("https://practicesoftwaretesting.com/");
  }

  getPriceSlider() {
    return this.page.locator(".ngx-slider");
  }
  getSearchInput() {
    return this.page.locator("data-test='search-query']");
  }

  getSearchButton() {
    return this.page.locator('button[type="submit"]');
  }

  async setPriceRange(minValue, maxValue) {
    const minHandle = this.priceSliderMinHandle;
    const maxHandle = this.priceSliderMaxHandle;

    const minHandleBox = await minHandle.boundingBox();
    const maxHandleBox = await maxHandle.boundingBox();

    await this.page.mouse.move(
      minHandleBox.x + minHandleBox.width / 2,
      minHandleBox.y + minHandleBox.height / 2
    );
    await this.page.mouse.down();
    await this.page.mouse.move(
      minHandleBox.x + (minValue / 200) * minHandleBox.width,
      minHandleBox.y + minHandleBox.height / 2
    );
    await this.page.mouse.up();

    // Drag the max handle to the desired position (30)
    await this.page.mouse.move(
      maxHandleBox.x + maxHandleBox.width / 2,
      maxHandleBox.y + maxHandleBox.height / 2
    );
    await this.page.mouse.down();
    await this.page.mouse.move(
      maxHandleBox.x + (maxValue / 200) * maxHandleBox.width,
      maxHandleBox.y + maxHandleBox.height / 2
    );
    await this.page.mouse.up();
  }

  getProductsList() {
    return this.page.locator('[data-test="filter_completed"]');
  }

  getProductItem() {
    return this.page.locator('[data-test^="product-"]');
  }

  getProductPrice() {
    return this.page.locator('[data-test="product-price"]');
  }

  getProductName() {
    return this.page.locator('[data-test="product-name"]');
  }

  getPricedProducts() {
    return this.page.locator(
      '[data-test^="product-"]:has([data-test="product-price"])'
    );
  }
  getSearchBar() {
    return this.page.locator('[data-test="search-query"]');
  }

  getSearchButton() {
    return this.page.locator('[data-test="search-submit"]');
  }
};
