# OrangeHRM Playwright + Cucumber BDD Framework

A TypeScript BDD test automation framework using Playwright + Cucumber with Page Object Model.

## 📁 Project Structure

```
orangehrm-cucumber/
├── features/                    # Gherkin feature files
│   ├── login.feature
│   ├── dashboard.feature
│   └── employee.feature
├── src/
│   ├── pages/                   # Page Object Model classes
│   │   ├── BasePage.ts
│   │   ├── LoginPage.ts
│   │   ├── DashboardPage.ts
│   │   └── EmployeePage.ts
│   ├── steps/                   # Cucumber step definitions
│   │   ├── login.steps.ts
│   │   ├── dashboard.steps.ts
│   │   └── employee.steps.ts
│   ├── hooks/                   # Before/After hooks + World
│   │   ├── world.ts
│   │   └── hooks.ts
│   └── utils/
│       └── env.ts               # Environment config
├── reports/                     # Test reports output
│   └── generate-report.js
├── cucumber.config.ts
├── tsconfig.json
└── package.json
```

## 🚀 Setup

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install chromium
```

## ▶️ Running Tests

```bash
# Run all tests
npm test

# Run by tag
npm run test:login
npm run test:dashboard
npm run test:employee

# Run smoke tests only
npx cucumber-js --tags @smoke

# Run and generate HTML report
npm test && npm run report
```

## 🏷️ Available Tags

| Tag          | Description                    |
|--------------|--------------------------------|
| `@login`     | All login scenarios            |
| `@dashboard` | All dashboard scenarios        |
| `@employee`  | All employee management tests  |
| `@smoke`     | Critical smoke tests           |
| `@positive`  | Happy path scenarios           |
| `@negative`  | Error/validation scenarios     |
| `@security`  | Security-related tests         |

## 🧱 Adding a New Page

1. Create `src/pages/NewPage.ts` extending `BasePage`
2. Add locators and action methods
3. Create `features/newpage.feature` with Gherkin scenarios
4. Create `src/steps/newpage.steps.ts` with step definitions
