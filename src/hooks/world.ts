import { Browser, BrowserContext, Page, chromium } from "playwright";
import { IWorldOptions, World, setWorldConstructor } from "@cucumber/cucumber";
import { ENV } from "../utils/env";

export interface ICustomWorld extends World {
  browser: Browser;
  context: BrowserContext;
  page: Page;
}

export class CustomWorld extends World implements ICustomWorld {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;

  constructor(options: IWorldOptions) {
    super(options);
  }

  async init() {
    this.browser = await chromium.launch({ headless: false, slowMo: 50 });
    this.context = await this.browser.newContext({
      baseURL: ENV.BASE_URL,
      viewport: { width: 1280, height: 720 },
    });
    this.page = await this.context.newPage();
    this.page.setDefaultTimeout(ENV.TIMEOUT);
  }

  async teardown() {
    await this.page?.close();
    await this.context?.close();
    await this.browser?.close();
  }
}

setWorldConstructor(CustomWorld);
