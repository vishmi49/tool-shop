const { test, expect } = require("@playwright/test");
const { registerPage } = require("../pages/register.page");

test.describe("Registration Page Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://practicesoftwaretesting.com/auth/register");
  });

  test("should register a new user successfully", async ({ page }) => {
    const register = new registerPage(page);

    await register.enterFirstName("Johnny");
    await register.enterLastName("Doe");
    await register.enterDateOfBirth("1990-01-01");
    await register.enterStreet("123 Main St");
    await register.enterCity("Anytown");
    await register.enterPostalCode("12345");
    await register.enterState("CA");
    await register.enterCountry("NL");
    await register.enterPhone("1234567890");
    await register.enterEmail("johnny@gmail.com");
    await register.enterPassword("SecurePassword123@");
    await register.passwordErrorMessages();
    const areRequirementsMet = await register.areRequirmentsMet();
    expect(areRequirementsMet).toBe(true);
    await register.clickRegisterButton();

    expect(page).toHaveURL("https://practicesoftwaretesting.com/auth/login");
  });

  //password should fullfill all the requirmeent to successfully register
  test("should not register with weak password", async ({ page }) => {
    const register = new registerPage(page);

    await register.enterFirstName("Jane");
    await register.enterLastName("Doe");
    await register.enterDateOfBirth("1990-01-01");
    await register.enterStreet("123 Main St");
    await register.enterCity("Anytown");
    await register.enterPostalCode("12345");
    await register.enterState("CA");
    await register.enterCountry("NL");
    await register.enterPhone("1234567890");
    await register.enterEmail("jane@gmail.com");
    await register.enterPassword("weakpass");
    await register.clickRegisterButton();

    await register.passwordErrorMessages();
    const areRequirementsMet = await register.areRequirmentsMet();
    expect(areRequirementsMet).toBe(false);
  });
});
