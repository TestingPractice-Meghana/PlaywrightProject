import { Before, After, AfterStep, Status } from "@cucumber/cucumber";
import { CustomWorld } from "./world";

Before(async function (this: CustomWorld) {
  await this.init();
});

AfterStep(async function (this: CustomWorld, { result, pickleStep }) {
  if (result?.status === Status.FAILED) {
    const screenshot = await this.page.screenshot({ fullPage: true });
    await this.attach(screenshot, "image/png");
    console.error(`\n❌ Step failed: "${pickleStep.text}"`);
  }
});

After(async function (this: CustomWorld) {
  await this.teardown();
});
