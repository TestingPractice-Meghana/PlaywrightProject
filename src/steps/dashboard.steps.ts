import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { CustomWorld } from "../hooks/world";
import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";

let dashboardPage: DashboardPage;

Given(
  "I am logged in as {string} with password {string}",
  async function (this: CustomWorld, username: string, password: string) {
    const loginPage = new LoginPage(this.page);
    await loginPage.goto();
    await loginPage.login(username, password);
    await this.page.waitForURL(/dashboard/, { timeout: 15000 });
  }
);

Given("I am on the Dashboard page", async function (this: CustomWorld) {
  dashboardPage = new DashboardPage(this.page);
  await dashboardPage.goto();
});

Then("the sidebar menu should be visible", async function (this: CustomWorld) {
  await expect(dashboardPage.sidebarMenu).toBeVisible();
});

Then(
  "the user dropdown should show the logged-in username",
  async function (this: CustomWorld) {
    await expect(dashboardPage.userDropdownName).toBeVisible();
    const name = await dashboardPage.getLoggedInUsername();
    expect(name.trim().length).toBeGreaterThan(0);
  }
);

Then(
  "the quick launch section should have at least {int} widgets",
  async function (this: CustomWorld, count: number) {
    const widgetCount = await dashboardPage.getQuickLaunchCount();
    expect(widgetCount).toBeGreaterThanOrEqual(count);
  }
);

When(
  "I click {string} in the sidebar",
  async function (this: CustomWorld, itemName: string) {
    await dashboardPage.navigateToSidebarItem(itemName);
  }
);

Then("I should be on the Employee List page", async function (this: CustomWorld) {
  await expect(this.page).toHaveURL(/viewEmployeeList/);
});

When("I click the user dropdown", async function (this: CustomWorld) {
  dashboardPage = dashboardPage ?? new DashboardPage(this.page);
  await dashboardPage.userDropdown.click();
});

When("I click Logout", async function (this: CustomWorld) {
  await dashboardPage.logoutMenuItem.waitFor({ state: "visible" });
  await dashboardPage.logoutMenuItem.click();
});

Then("I should be redirected to the login page", async function (this: CustomWorld) {
  await this.page.waitForURL(/login/, { timeout: 10000 });
  await expect(this.page).toHaveURL(/login/);
});
