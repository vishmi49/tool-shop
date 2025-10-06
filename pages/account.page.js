const { expect } = require("@playwright/test");

class AccountPage {
  constructor(page) {
    this.page = page;
    this.accountName = page.locator("#menu");
  }

  getAccountName() {
    return this.accountName;
  }

  getAccountNameText() {
    return this.accountName.textContent();
  }

  menuDropdwon() {
    return this.page.locator(".dropdown-menu.show");
  }

  menuItem() {
    return this.page.locator(".dropdown-menu.show li");
  }

  getMyFavoritesMenu() {
    return this.page.locator('[data-test="nav-my-favorites"]');
  }
}

module.exports = { AccountPage };
