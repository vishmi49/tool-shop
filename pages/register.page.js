const { expect } = require("@playwright/test");

exports.registerPage = class RegisterPage {
  constructor(page) {
    this.page = page;
    this.firstName = page.locator("id=first_name");
    this.lastName = page.locator("id=last_name");
    this.dateOfBirth = page.locator("id=dob");
    this.street = page.locator("id=street");
    this.city = page.locator("id=city");
    this.postalCode = page.locator("id=postal_code");
    this.state = page.locator("id=state");
    this.country = page.locator("id=country");
    this.phone = page.locator("id=phone");
    this.email = page.locator("id=email");
    this.password = page.locator("id=password");
    this.registerButton = page.locator('button[type="submit"]');
    this.passwordError = page.locator("data-test=password-error");
    this.passwordRequirements = page.locator("id=passwordHelp");
  }

  async enterFirstName(firstName) {
    await this.firstName.fill(firstName);
  }

  async enterLastName(lastName) {
    await this.lastName.fill(lastName);
  }

  async enterDateOfBirth(dateOfBirth) {
    await this.dateOfBirth.fill(dateOfBirth);
  }
  async enterStreet(street) {
    await this.street.fill(street);
  }
  async enterCity(city) {
    await this.city.fill(city);
  }
  async enterPostalCode(postalCode) {
    await this.postalCode.fill(postalCode);
  }
  async enterState(state) {
    await this.state.fill(state);
  }
  async enterCountry(country) {
    await this.country.selectOption({ value: country });
  }
  async enterPhone(phone) {
    await this.phone.fill(phone);
  }
  async enterEmail(email) {
    await this.email.fill(email);
  }
  async enterPassword(password) {
    await this.password.fill(password);
  }
  async clickRegisterButton() {
    await this.registerButton.click();
  }
  async passwordErrorMessages() {
    await this.passwordError.waitFor({ state: "visible" });
  }
  async areRequirmentsMet() {
    const requirements = await this.passwordRequirements.locator("li");
    const requirementsCount = await requirements.count();

    for (let i = 0; i < requirementsCount; i++) {
      const requiremnt = requirements.nth(i);
      const hasTextSuccessClass = await requiremnt.evaluate((el) =>
        el.classList.contains("text-success")
      );
      if (!hasTextSuccessClass) {
        return false;
      }
    }
    return true;
  }
};
