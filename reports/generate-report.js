const report = require("multiple-cucumber-html-reporter");

report.generate({
  jsonDir: "reports/",
  reportPath: "reports/html-report/",
  metadata: {
    browser: { name: "chrome", version: "latest" },
    device: "Local machine",
    platform: { name: "Windows", version: "10" },
  },
  customData: {
    title: "OrangeHRM Test Report",
    data: [
      { label: "Project", value: "OrangeHRM Playwright Cucumber" },
      { label: "Execution Start Time", value: new Date().toLocaleString() },
    ],
  },
});
