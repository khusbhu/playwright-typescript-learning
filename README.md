# Playwright Automation with TypeScript

## Project Overview

This repository documents my hands-on learning journey in web automation testing using Playwright and TypeScript.

The objective is to transition from manual testing to automation testing by developing strong programming fundamentals and gradually building a scalable, maintainable test automation framework.

## Technologies and Tools

- TypeScript
- Playwright
- Node.js
- npm
- Visual Studio Code
- Git and GitHub
- GitHub Actions
- Microsoft Edge

## Learning Progress

### Phase 1: TypeScript Fundamentals

- [x] Variables and data types
- [x] Operators and conditional statements
- [x] Arrays and loops
- [x] Functions and reusable utilities
- [x] Objects and interfaces
- [x] Classes and constructors
- [x] Inheritance and modules
- [x] Promises and asynchronous programming
- [x] Async/await and error handling

### Phase 2: Playwright Fundamentals

- [x] Playwright installation and configuration
- [x] Browser, browser context and page concepts
- [x] First automation test
- [x] Page title and URL assertions
- [x] Headed and headless execution
- [x] HTML test reports
- [ ] Locators and web element interactions
- [ ] Auto-waiting and assertions
- [ ] Positive and negative login scenarios
- [ ] Handling dropdowns, alerts and multiple tabs

### Phase 3: Automation Framework Development

- [ ] Page Object Model (POM)
- [ ] Data-driven testing
- [ ] Reusable fixtures
- [ ] Environment configuration
- [ ] Screenshots and trace analysis
- [ ] Cross-browser testing
- [ ] API testing
- [ ] CI/CD integration and validation

## Project Structure

| File or Directory | Description |
|---|---|
| typescript-basics/ | TypeScript learning exercises and assignments |
| tests/ | Playwright automation test scripts |
| utils/ | Reusable utility functions |
| .github/workflows/ | GitHub Actions workflow configuration |
| playwright.config.ts | Playwright test configuration |
| tsconfig.json | TypeScript configuration |
| package.json | Project dependencies |
| .gitignore | Git exclusion rules |

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Clone the Repository

```bash
git clone https://github.com/khusbhu/playwright-typescript-learning.git
cd playwright-typescript-learning
```

### Install Dependencies

```bash
npm ci
```

### Install Playwright Browsers

```bash
npx playwright install
```

## Test Execution

### Run All Tests

```bash
npx playwright test
```

### Run Tests in Headed Mode

```bash
npx playwright test --headed
```

### Run Tests in Microsoft Edge

```bash
npx playwright test --project="Microsoft Edge"
```

### Run a Specific Test File

```bash
npx playwright test tests/first-test.spec.ts
```

### View HTML Test Report

```bash
npx playwright show-report
```

## Application Under Test

SauceDemo: https://www.saucedemo.com/

SauceDemo is a demonstration e-commerce application used to practice web automation testing.

## Project Goals

- Develop practical automation testing skills.
- Write clean, reusable and maintainable code.
- Implement industry-standard automation design patterns.
- Automate positive and negative business scenarios.
- Integrate automated tests into CI/CD pipelines.
- Build a professional automation testing portfolio.

## Project Status

Actively learning and developing. This repository will be updated as new automation concepts and framework components are implemented.

## Author

**Vijaya Lakshmi**

Manual Testing | Playwright | TypeScript | Test Automation
