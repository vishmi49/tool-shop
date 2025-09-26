const { loginPage } = require("../pages/login.page");
const { accountPage } = require("../pages/account.page");
const { productHomePage } = require("../pages/product-home.page");
const { ProductDetailsPage } = require("../pages/product-details.page");
const { expect } = require("@playwright/test");

class Util {
  static async userLogin(page, email, password) {
    const login = new loginPage(page);
    const account = new accountPage(page);

    await page.goto("https://practicesoftwaretesting.com/auth/login");
    await login.enterEmail(email);
    await login.enterPassword(password);
    await login.clickLoginButton();

    await expect(account.accountName).toBeVisible();
  }

  static async userLogout(page) {
    const login = new loginPage(page);
    const account = new accountPage(page);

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
}
module.exports = Util;
