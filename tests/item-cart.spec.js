const { test, expect } = require("@playwright/test");
const { ProductDetailsPage } = require("../pages/product-details.page");
const { productHomePage } = require("../pages/product-home.page");
const { AccountPage } = require("../pages/account.page");
const { ItemCartPage } = require("../pages/item-cart-page");

const Util = require("../support/util");

test.describe("Item Cart Page Tests", () => {
  let productDetailsPage;
  let productHome;
  let accountPage;
  let itemCartPage;

  test.beforeEach(async ({ page }) => {
    productHome = new productHomePage(page);
    productDetailsPage = new ProductDetailsPage(page);
    accountPage = new AccountPage(page);
    itemCartPage = new ItemCartPage(page);

    const email = "customer3@practicesoftwaretesting.com";
    const password = "pass123";

    await Util.userLogin(page, email, password);
  });

  test.afterEach(async ({ page }) => {
    await Util.userLogout(page);
  });

  test("should be able to display product quantity in cart", async ({
    page,
  }) => {
    const productName = "Thor Hammer";
    const quantity = "1";
    await Util.searchProduct(page, productName);
    await Util.addProductsToCart(page, productName);
    await itemCartPage.navigateToItemCart();
    await itemCartPage.getProductTitle().first().waitFor({ state: "visible" });
    const actualQuantity = await itemCartPage
      .getSpecificProductQuantity(productName)
      .inputValue();
    expect(actualQuantity).toBe(quantity);
    await Util.removeProductsFromCart(page, productName);
  });

  test("should display the accurate line total for a product", async ({
    page,
  }) => {
    const productName = "Bolt Cutters";
    await Util.addMultipleProductsToCart(page, productName);
    await itemCartPage.navigateToItemCart();
    await itemCartPage.getProductTitle().first().waitFor({ state: "visible" });
    const quantity = await itemCartPage
      .getProductQuantity()
      .first()
      .inputValue();
    const priceText = await itemCartPage
      .getProductPrice()
      .first()
      .textContent();
    const lineTotal = await itemCartPage.getItemTotal().first().textContent();

    const price = parseFloat(priceText.replace("$", ""));
    const expectedLinePrice = parseFloat(lineTotal.replace("$", ""));
    const calculatedLinePrice = price * parseInt(quantity);
    console.log(calculatedLinePrice);
    expect(calculatedLinePrice).toBe(expectedLinePrice);
    await Util.removeProductsFromCart(page, productName);
  });

  test("should be display the accurate car total ", async ({ page }) => {
    const productName1 = "Thor Hammer";
    const productName2 = "Bolt Cutters";

    await Util.addProductsToCart(page, productName1);
    await Util.addProductsToCart(page, productName2);
    await itemCartPage.navigateToItemCart();

    const rows = itemCartPage.getCartRows();
    await expect(rows.first()).toBeVisible({ timeout: 5000 });

    const rowCount = await rows.count();
    expect(rowCount).toBeGreaterThan(0);
    let calculatedTotal = 0;

    for (let i = 0; i < rowCount; i++) {
      const priceText = await rows
        .nth(i)
        .locator('[data-test="line-price"]')
        .innerText();
      const priceValue = parseFloat(priceText.replace("$", ""));
      calculatedTotal += priceValue;
    }
    console.log("Calculated Total:", calculatedTotal);

    const cartTotalText = await itemCartPage.getCartTotal().innerText();
    const cartTotalValue = parseFloat(cartTotalText.replace("$", ""));
    console.log("Cart Total :", cartTotalValue);

    expect(calculatedTotal).toBe(cartTotalValue);

    await Util.removeProductsFromCart(page, productName1);
    await Util.removeProductsFromCart(page, productName2);

    await expect(itemCartPage.getEmptyCartMessage()).toHaveText(
      "The cart is empty. Nothing to display.",
      { timeout: 10000 }
    );
  });
});
