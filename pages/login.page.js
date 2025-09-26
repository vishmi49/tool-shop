const { expect } = require("@playwright/test");

exports.loginPage = class LoginPage {
  constructor(page) {
    this.page = page;
    this.email = page.locator("id=email");
    this.password = page.locator("id=password");
    this.loginButton = page.locator('input[type="submit"]');
    this.loginError = page.locator("data-test=login-error");
    this.loginTitle = page.locator("h3");
  }

  async LoginTitle() {
    return this.loginTitle.textContent();
  }

  async enterEmail(email) {
    await this.email.fill(email);
  }
  async enterPassword(password) {
    await this.password.fill(password);
  }
  async clickLoginButton() {
    await this.loginButton.click();
  }

  async loginErrorMessage() {
    await this.loginError.waitFor({ state: "visible" });
  }
};
