import { Given, When, Then, DataTable } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { CustomWorld } from "../hooks/world";
import { EmployeePage } from "../pages/EmployeePage";

let employeePage: EmployeePage;

Given("I am on the Employee List page", async function (this: CustomWorld) {
  employeePage = new EmployeePage(this.page);
  await employeePage.goto();
});

Then("the Employee List header should be visible", async function (this: CustomWorld) {
  await expect(employeePage.pageHeader).toBeVisible();
});

Then("the Add button should be visible", async function (this: CustomWorld) {
  await expect(employeePage.addEmployeeButton).toBeVisible();
});

Then("the employee table should be displayed", async function (this: CustomWorld) {
  await expect(employeePage.employeeTable).toBeVisible();
});

When("I click the Add Employee button", async function (this: CustomWorld) {
  await employeePage.clickAddEmployee();
});

When(
  "I fill in the employee details:",
  async function (this: CustomWorld, dataTable: DataTable) {
    const [row] = dataTable.hashes();
    await employeePage.fillEmployeeDetails(
      row.firstName,
      row.middleName,
      row.lastName
    );
  }
);

When("I save the employee", async function (this: CustomWorld) {
  await employeePage.saveEmployee();
});

Then("I should see a success message", async function (this: CustomWorld) {
  const msg = await employeePage.getSuccessToastMessage();
  expect(msg).toBeTruthy();
});

When(
  "I search for employee by name {string}",
  async function (this: CustomWorld, name: string) {
    employeePage = employeePage ?? new EmployeePage(this.page);
    await employeePage.searchByEmployeeName(name);
  }
);

Then("the search results should be displayed", async function (this: CustomWorld) {
  await expect(employeePage.employeeTable).toBeVisible();
});

Then(
  "at least {int} employee record should be shown",
  async function (this: CustomWorld, count: number) {
    const rowCount = await employeePage.getEmployeeCount();
    expect(rowCount).toBeGreaterThanOrEqual(count);
  }
);

Then(
  "I should see {string}",
  async function (this: CustomWorld, message: string) {
    if (message === "No Records Found") {
      await expect(employeePage.noRecordsFound).toBeVisible();
    } else {
      await expect(this.page.getByText(message)).toBeVisible();
    }
  }
);
