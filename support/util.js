const { loginPage } = require("../pages/login.page");
const { AccountPage } = require("../pages/account.page");
const { productHomePage } = require("../pages/product-home.page");
const { ProductDetailsPage } = require("../pages/product-details.page");
const { FavoritesPage } = require("../pages/favorites.page");
const { ItemCartPage } = require("../pages/item-cart-page");
const { expect } = require("@playwright/test");

class Util {
  static async userLogin(page, email, password) {
    const login = new loginPage(page);
    const account = new AccountPage(page);

    await page.goto("https://practicesoftwaretesting.com/auth/login");
    await login.enterEmail(email);
    await login.enterPassword(password);
    await login.clickLoginButton();

    await expect(account.accountName).toBeVisible({ timeout: 10000 });
    // await expect(account.accountName).toHaveText("Bob Smith");
  }

  static async userLogout(page) {
    const login = new loginPage(page);
    const account = new AccountPage(page);

    await page.goto("https://practicesoftwaretesting.com/account");
    await account.getAccountName().click();
    const menuItem = await account.menuItem().filter({ hasText: "Sign out" });
    await menuItem.click();

    await expect(login.loginTitle).toBeVisible();
  }

  static async searchProduct(page, searchItem) {
    const productHome = new productHomePage(page);
    const productDetailsPage = new ProductDetailsPage(page);

    await productHome.navigateToProducthome();

    await productHome.getSearchBar().fill(searchItem);
    await productHome.getSearchButton().click();

    await productDetailsPage
      .getProductName()
      .first()
      .waitFor({ state: "visible" });
    await expect(productDetailsPage.getProductName().first()).toHaveText(
      searchItem
    );
  }

  static async addProductsToCart(page, productName) {
    const productHome = new productHomePage(page);
    const productDetailsPage = new ProductDetailsPage(page);
    const itemCartPage = new ItemCartPage(page);

    await page.goto("https://practicesoftwaretesting.com/");
    await Util.searchProduct(page, productName);
    await productHome.getProductName().first().click();
    await productDetailsPage.getAddToCartButton().click();
    await expect(productDetailsPage.getToastMessage()).toBeVisible();
    await expect(productDetailsPage.getToastMessage()).toHaveText(
      "Product added to shopping cart."
    );

    await itemCartPage.navigateToItemCart();
    const actualQuantity = await itemCartPage
      .getSpecificProductQuantity(productName)
      .inputValue();
    expect(actualQuantity).toBe("1");
  }

  static async addMultipleProductsToCart(page, productName) {
    const productHome = new productHomePage(page);
    const productDetailsPage = new ProductDetailsPage(page);
    let quantityValue = 1;

    await Util.searchProduct(page, productName);
    await productHome.getProductName().first().click();
    await productDetailsPage.getIncreaseQuantityButton().click();
    quantityValue += 1;
    await expect(productDetailsPage.getItemQuantity()).toHaveValue(
      quantityValue.toString()
    );
    await productDetailsPage.getAddToCartButton().click();
    await expect(productDetailsPage.getToastMessage()).toBeVisible();
    expect(productDetailsPage.getToastMessage()).toHaveText(
      "Product added to shopping cart."
    );
  }

  static async removeProductsFromCart(page, productName) {
    const itemCartPage = new ItemCartPage(page);

    page.goto("https://practicesoftwaretesting.com/checkout");
    await itemCartPage
      .getDeleteButton(productName)
      .waitFor({ state: "visible" });
    await itemCartPage.getDeleteButton(productName).click();
    await expect(itemCartPage.getToastMessage()).toBeVisible();
    expect(itemCartPage.getToastMessage()).toHaveText("Product deleted.");
  }

  static async removeFavorites(page) {
    const favoritesPage = new FavoritesPage(page);

    await page.goto("https://practicesoftwaretesting.com/account/favorites");
    await favoritesPage.getDeleteButton().first().click();
    await expect(favoritesPage.getEmptyFavoritesMessage()).toHaveText(
      "There are no favorites yet. In order to add favorites, please go to the product listing and mark some products as your favorite."
    );
  }
}
module.exports = Util;
