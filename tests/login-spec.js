const { test, expect } = require("@playwright/test");
const { loginPage } = require("../pages/login.page");
const { accountPage } = require("../pages/account.page");
const Util = require("../support/util");

test.describe("Login Page Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://practicesoftwaretesting.com/auth/login");
  });

  test("should login with valid credentials", async ({ page }) => {
    const login = new loginPage(page);
    const account = new accountPage(page);

    const email = "customer3@practicesoftwaretesting.com";
    const password = "pass123";

    await login.enterEmail(email);
    await login.enterPassword(password);
    await login.clickLoginButton();
    await expect(account.accountName).toBeVisible();
    await expect(account.accountName).toHaveText("Bob Smith");
  });

  test("should not be able to login with invalid credentials", async ({
    page,
  }) => {
    const login = new loginPage(page);

    const invalidEmail = "tan@gmail.com";
    const invalidPassword = "Tanya780@";

    await login.enterEmail(invalidEmail);
    await login.enterPassword(invalidPassword);
    await login.clickLoginButton();
    await login.loginErrorMessage();
  });

  test("should logout successfully", async ({ page }) => {
    const login = new loginPage(page);
    const account = new accountPage(page);
    const email = "customer3@practicesoftwaretesting.com";
    const password = "pass123";

    await Util.userLogin(page, email, password);

    await account.getAccountName().click();
    const menuItem = await account.menuItem().filter({ hasText: "Sign out" });
    await menuItem.click();

    await expect(login.loginTitle).toBeVisible();
  });
});
