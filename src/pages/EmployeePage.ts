import { Page, Locator } from "playwright";
import { BasePage } from "./BasePage";

export class EmployeePage extends BasePage {
  // ── Locators ────────────────────────────────────────────────────────────────
  readonly pageHeader: Locator;
  readonly addEmployeeButton: Locator;
  readonly firstNameInput: Locator;
  readonly middleNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly employeeIdInput: Locator;
  readonly saveButton: Locator;
  readonly searchButton: Locator;
  readonly employeeNameSearch: Locator;
  readonly employeeIdSearch: Locator;
  readonly employeeTable: Locator;
  readonly tableRows: Locator;
  readonly noRecordsFound: Locator;
  readonly successToast: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeader         = page.getByRole("heading", { name: "Employee List" });
    this.addEmployeeButton  = page.getByRole("button", { name: "Add" });
    this.firstNameInput     = page.locator("input[name='firstName']");
    this.middleNameInput    = page.locator("input[name='middleName']");
    this.lastNameInput      = page.locator("input[name='lastName']");
    this.employeeIdInput    = page.locator(
      "//label[text()='Employee Id']/../../following-sibling::div//input"
    );
    this.saveButton         = page.getByRole("button", { name: "Save" });
    this.searchButton       = page.getByRole("button", { name: "Search" });
    this.employeeNameSearch = page.locator(
      "//label[text()='Employee Name']/../../following-sibling::div//input"
    );
    this.employeeIdSearch   = page.locator(
      "//label[text()='Employee Id']/../../following-sibling::div//input"
    );
    this.employeeTable      = page.locator(".oxd-table");
    this.tableRows          = page.locator(".oxd-table-body .oxd-table-row");
    this.noRecordsFound     = page.locator(".oxd-text--span", {
      hasText: "No Records Found",
    });
    this.successToast       = page.locator(".oxd-toast--success");
  }

  // ── Actions ─────────────────────────────────────────────────────────────────
  async goto() {
    await this.navigate("/web/index.php/pim/viewEmployeeList");
    await this.waitForPageLoad();
  }

  async clickAddEmployee() {
    await this.addEmployeeButton.click();
    await this.waitForPageLoad();
  }

  async fillEmployeeDetails(
    firstName: string,
    middleName: string,
    lastName: string
  ) {
    await this.firstNameInput.fill(firstName);
    await this.middleNameInput.fill(middleName);
    await this.lastNameInput.fill(lastName);
  }

  async saveEmployee() {
    await this.saveButton.click();
    await this.waitForPageLoad();
  }

  async searchByEmployeeName(name: string) {
    await this.employeeNameSearch.fill(name);
    await this.searchButton.click();
    await this.waitForPageLoad();
  }

  async searchByEmployeeId(id: string) {
    await this.employeeIdSearch.fill(id);
    await this.searchButton.click();
    await this.waitForPageLoad();
  }

  // ── Getters ──────────────────────────────────────────────────────────────────
  async getEmployeeCount(): Promise<number> {
    return this.tableRows.count();
  }

  async isEmployeeInTable(name: string): Promise<boolean> {
    const row = this.page.locator(".oxd-table-row", { hasText: name });
    return row.isVisible();
  }

  async isNoRecordsDisplayed(): Promise<boolean> {
    return this.noRecordsFound.isVisible();
  }

  async getSuccessToastMessage(): Promise<string> {
    await this.successToast.waitFor({ state: "visible" });
    return (await this.successToast.textContent()) ?? "";
  }
}
