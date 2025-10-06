const { test, expect } = require("@playwright/test");
const { ProductDetailsPage } = require("../pages/product-details.page");
const { productHomePage } = require("../pages/product-home.page");
const { FavoritesPage } = require("../pages/favorites.page");
const { AccountPage } = require("../pages/account.page");
const { ItemCartPage } = require("../pages/item-cart-page");

const Util = require("../support/util");

test.describe("Product Details Page Tests", () => {
  let productDetailsPage;
  let productHome;
  let favoritesPage;
  let accountPage;
  let itemCartPage;

  test.beforeEach(async ({ page }) => {
    productHome = new productHomePage(page);
    productDetailsPage = new ProductDetailsPage(page);
    favoritesPage = new FavoritesPage(page);
    accountPage = new AccountPage(page);
    itemCartPage = new ItemCartPage(page);

    const email = "customer3@practicesoftwaretesting.com";
    const password = "pass123";

    await Util.userLogin(page, email, password);
  });

  test.afterEach(async ({ page }) => {
    await Util.userLogout(page);
  });

  test("should display correct product details", async ({ page }) => {
    const productName = "Thor Hammer";
    await Util.searchProduct(page);
    productHome.getProductName().first().click();
    await expect(productDetailsPage.getProductPrice()).toBeVisible();
    await expect(productDetailsPage.getProductDescription()).toBeVisible();
    await expect(productDetailsPage.getAddToCartButton()).toBeVisible();
    await expect(productDetailsPage.getProductName().first()).toHaveText(
      productName
    );
  });

  test("should be able increase product quantity", async ({ page }) => {
    let initialQuantity;
    await Util.searchProduct(page);
    productHome.getProductName().first().click();
    initialQuantity = await productDetailsPage.getItemQuantity().inputValue();
    let quantityValue = parseInt(initialQuantity);
    await productDetailsPage.getIncreaseQuantityButton().click();
    quantityValue += 1;
    await expect(productDetailsPage.getItemQuantity()).toHaveValue(
      quantityValue.toString()
    );
  });

  test("should be able decrease product quantity", async ({ page }) => {
    let initialQuanitity;
    await Util.searchProduct(page);
    productHome.getProductName().first().click();
    await productDetailsPage.getIncreaseQuantityButton().click();

    initialQuanitity = await productDetailsPage.getItemQuantity().inputValue();
    let quantityValue = parseInt(initialQuanitity);

    await productDetailsPage.getDecreaseQuantityButton().click();
    quantityValue -= 1;
    await expect(productDetailsPage.getItemQuantity()).toHaveValue(
      quantityValue.toString()
    );
  });

  test("should add product to cart", async ({ page }) => {
    const productName = "Thor Hammer";
    await Util.searchProduct(page, productName);
    productHome.getProductName().first().click();
    await productDetailsPage.getAddToCartButton().click();
    await expect(productDetailsPage.getToastMessage()).toBeVisible();
    expect(productDetailsPage.getToastMessage()).toHaveText(
      "Product added to shopping cart."
    );

    expect(productDetailsPage.getCartQuantity()).toHaveText("1");
    await Util.removeProductsFromCart(page, productName);
  });

  test("should add product to favorites", async ({ page }) => {
    const productName = "Thor Hammer";
    await Util.searchProduct(page, productName);
    productHome.getProductName().first().click();
    await productDetailsPage.getAddToFavoritesButton().click();
    await expect(productDetailsPage.getToastMessage()).toBeVisible();
    expect(productDetailsPage.getToastMessage()).toHaveText(
      "Product added to your favorites list."
    );
    page.goto("https://practicesoftwaretesting.com/account/favorites");
    await favoritesPage
      .getProductName(productName)
      .first()
      .waitFor({ state: "visible" });

    await expect(favoritesPage.getEmptyFavoritesMessage()).toBeVisible();
    await Util.removeFavorites(page);
  });
});
