import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { CustomWorld } from "../hooks/world";
import { LoginPage } from "../pages/LoginPage";

let loginPage: LoginPage;

Given("I am on the OrangeHRM login page", async function (this: CustomWorld) {
  loginPage = new LoginPage(this.page);
  await loginPage.goto();
  await expect(this.page).toHaveURL(/login/);
});

When("I enter username {string}", async function (this: CustomWorld, username: string) {
  loginPage = loginPage ?? new LoginPage(this.page);
  await loginPage.enterUsername(username);
});

When("I enter password {string}", async function (this: CustomWorld, password: string) {
  loginPage = loginPage ?? new LoginPage(this.page);
  await loginPage.enterPassword(password);
});

When("I click the Login button", async function (this: CustomWorld) {
  loginPage = loginPage ?? new LoginPage(this.page);
  await loginPage.clickLogin();
});

Then("I should be redirected to the Dashboard", async function (this: CustomWorld) {
  await this.page.waitForURL(/dashboard/, { timeout: 15000 });
  await expect(this.page).toHaveURL(/dashboard/);
});

Then("the Dashboard header should be visible", async function (this: CustomWorld) {
  await expect(
    this.page.getByRole("heading", { name: "Dashboard" })
  ).toBeVisible();
});

Then(
  "I should see an error message {string}",
  async function (this: CustomWorld, message: string) {
    const errorMsg = await loginPage.getErrorMessage();
    expect(errorMsg).toContain(message);
  }
);

Then("I should see a username validation error", async function (this: CustomWorld) {
  await expect(loginPage.usernameError).toBeVisible();
});

Then("I should see a password validation error", async function (this: CustomWorld) {
  await expect(loginPage.passwordError).toBeVisible();
});

Then(
  "I should see {int} validation errors",
  async function (this: CustomWorld, count: number) {
    const errors = this.page.locator(".oxd-input-field-error-message");
    await expect(errors).toHaveCount(count);
  }
);

Then(
  "the password field type should be {string}",
  async function (this: CustomWorld, type: string) {
    loginPage = new LoginPage(this.page);
    await loginPage.goto();
    await expect(loginPage.passwordInput).toHaveAttribute("type", type);
  }
);
