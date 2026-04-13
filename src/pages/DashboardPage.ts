import { Page, Locator } from "playwright";
import { BasePage } from "./BasePage";

export class DashboardPage extends BasePage {
  // ── Locators ────────────────────────────────────────────────────────────────
  readonly dashboardHeader: Locator;
  readonly userDropdown: Locator;
  readonly userDropdownName: Locator;
  readonly logoutMenuItem: Locator;
  readonly sidebarMenu: Locator;
  readonly quickLaunchWidgets: Locator;
  readonly timeAtWorkWidget: Locator;
  readonly myActionsWidget: Locator;

  constructor(page: Page) {
    super(page);
    this.dashboardHeader    = page.getByRole("heading", { name: "Dashboard" });
    this.userDropdown       = page.locator(".oxd-userdropdown-tab");
    this.userDropdownName   = page.locator(".oxd-userdropdown-name");
    this.logoutMenuItem     = page.getByRole("menuitem", { name: "Logout" });
    this.sidebarMenu        = page.locator(".oxd-sidepanel-body");
    this.quickLaunchWidgets = page.locator(".orangehrm-quick-launch-card");
    this.timeAtWorkWidget   = page.locator(
      "//p[text()='Time at Work']/ancestor::div[contains(@class,'widget')]"
    );
    this.myActionsWidget    = page.locator(
      "//p[text()='My Actions']/ancestor::div[contains(@class,'widget')]"
    );
  }

  // ── Actions ─────────────────────────────────────────────────────────────────
  async goto() {
    await this.navigate("/web/index.php/dashboard/index");
    await this.waitForPageLoad();
  }

  async logout() {
    await this.userDropdown.click();
    await this.logoutMenuItem.waitFor({ state: "visible" });
    await this.logoutMenuItem.click();
  }

  async navigateToSidebarItem(itemName: string) {
    await this.page
      .locator(".oxd-main-menu-item--name", { hasText: itemName })
      .click();
    await this.waitForPageLoad();
  }

  // ── Getters ─────────────────────────────────────────────────────────────────
  async getLoggedInUsername(): Promise<string> {
    return (await this.userDropdownName.textContent()) ?? "";
  }

  async isDashboardDisplayed(): Promise<boolean> {
    return this.dashboardHeader.isVisible();
  }

  async getQuickLaunchCount(): Promise<number> {
    return this.quickLaunchWidgets.count();
  }
}
