import { Page, Locator } from "playwright";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  // ── Locators ────────────────────────────────────────────────────────────────
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorAlert: Locator;
  readonly usernameError: Locator;
  readonly passwordError: Locator;
  readonly logo: Locator;
  readonly loginTitle: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput   = page.getByPlaceholder("Username");
    this.passwordInput   = page.getByPlaceholder("Password");
    this.loginButton     = page.getByRole("button", { name: "Login" });
    this.errorAlert      = page.locator(".oxd-alert-content-text");
    this.usernameError   = page.locator(
      "//input[@placeholder='Username']/../../following-sibling::span"
    );
    this.passwordError   = page.locator(
      "//input[@placeholder='Password']/../../following-sibling::span"
    );
    this.logo            = page.locator(".orangehrm-login-branding img");
    this.loginTitle      = page.locator(".orangehrm-login-title");
  }

  // ── Actions ─────────────────────────────────────────────────────────────────
  async goto() {
    await this.navigate("/web/index.php/auth/login");
    await this.waitForPageLoad();
  }

  async enterUsername(username: string) {
    await this.usernameInput.clear();
    await this.usernameInput.fill(username);
  }

  async enterPassword(password: string) {
    await this.passwordInput.clear();
    await this.passwordInput.fill(password);
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  async login(username: string, password: string) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  // ── Getters ──────────────────────────────────────────────────────────────────
  async getErrorMessage(): Promise<string> {
    await this.errorAlert.waitFor({ state: "visible" });
    return (await this.errorAlert.textContent()) ?? "";
  }

  async isLoginPageDisplayed(): Promise<boolean> {
    return this.loginButton.isVisible();
  }
}
