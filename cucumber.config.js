module.exports = {
  default: {
    paths: ["features/**/*.feature"],
    requireModule: ["ts-node/register"],
    require: [
      "src/hooks/world.ts",
      "src/hooks/hooks.ts",
      "src/steps/**/*.ts",
    ],
    format: [
      "progress-bar",
      "json:reports/cucumber-report.json",
      "html:reports/cucumber-report.html",
    ],
    formatOptions: { snippetInterface: "async-await" },
    publishQuiet: true,
  },
  login: {
    paths: ["features/login.feature"],
    requireModule: ["ts-node/register"],
    require: [
      "src/hooks/world.ts",
      "src/hooks/hooks.ts",
      "src/steps/login.steps.ts",
    ],
    formatOptions: { snippetInterface: "async-await" },
    publishQuiet: true,
  },
  dashboard: {
    paths: ["features/dashboard.feature"],
    requireModule: ["ts-node/register"],
    require: [
      "src/hooks/world.ts",
      "src/hooks/hooks.ts",
      "src/steps/login.steps.ts",
      "src/steps/dashboard.steps.ts",
    ],
    formatOptions: { snippetInterface: "async-await" },
    publishQuiet: true,
  },
  employee: {
    paths: ["features/employee.feature"],
    requireModule: ["ts-node/register"],
    require: [
      "src/hooks/world.ts",
      "src/hooks/hooks.ts",
      "src/steps/login.steps.ts",
      "src/steps/employee.steps.ts",
    ],
    formatOptions: { snippetInterface: "async-await" },
    publishQuiet: true,
  },
};