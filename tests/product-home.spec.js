const { test, expect } = require("@playwright/test");
const { productHomePage } = require("../pages/product-home.page");
const { ProductDetailsPage } = require("../pages/product-details.page");
const Util = require("../support/util");

test.describe("Product Home Page Tests", () => {
  let productHome;
  let productDetailsPage;
  test.beforeEach(async ({ page }) => {
    productHome = new productHomePage(page);
    productDetailsPage = new ProductDetailsPage(page);

    const email = "customer3@practicesoftwaretesting.com";
    const password = "pass123";

    await Util.userLogin(page, email, password);
  });

  test.afterEach(async ({ page }) => {
    await Util.userLogout(page);
  });

  test("should filter products by price range", async ({ page }) => {
    await productHome.navigateToProducthome();
    const minPrice = 0;
    const maxPrice = 30;

    await productHome.setPriceRange(minPrice, maxPrice);

    const pricedProducts = await productHome.getPricedProducts();
    await expect(pricedProducts.first()).toBeVisible();

    const productCount = await pricedProducts.count();

    console.log(`Number of products found: ${productCount}`);

    for (let i = 0; i < productCount; i++) {
      const productPrice = await pricedProducts
        .nth(i)
        .locator('[data-test="product-price"]');
      await expect(productPrice).toBeVisible({ timeout: 5000 });
      const priceText = await productPrice.textContent();
      const priceValue = parseFloat(priceText.replace(/[^0-9.-]+/g, ""));
      console.log(priceValue);
      expect(priceValue).toBeGreaterThanOrEqual(minPrice);
      expect(priceValue).toBeLessThanOrEqual(maxPrice);
    }
  });

  test("should search for a product", async ({ page }) => {
    await productHome.navigateToProducthome();
    const searchItem = "Thor Hammer";

    await productHome.getSearchBar().fill(searchItem);
    await productHome.getSearchButton().click();

    await productDetailsPage
      .getProductName()
      .first()
      .waitFor({ state: "visible" });
    await expect(productDetailsPage.getProductName().first()).toHaveText(
      searchItem
    );
  });
});
