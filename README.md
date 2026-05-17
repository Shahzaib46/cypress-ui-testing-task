# Cypress UI Testing Task

This project contains Cypress functional UI test cases.

## Task 1 - UI Test Suite (Functional Testing)

This task focuses on writing basic Cypress UI functional tests including login, navigation, and form testing using the SauceDemo website.

## Test Files

- login.cy.js
- navigation.cy.js
- form.cy.js

## Website Tested

https://www.saucedemo.com

## Test Cases Covered

### Login Tests
- Valid login
- Invalid password
- Empty login fields

### Navigation Tests
- Menu navigation
- Multi-page navigation

### Form Test
- Form submission and validation

## How to Run

### Install Dependencies

```bash
npm install
```

### Open Cypress

```bash
npx cypress open
```

### Run Tests in Terminal

```bash
npx cypress run
```

## Screenshots

Screenshots are included in the screenshots folder.

---

# Task 2 - Assertions, Aliases & Custom Commands

This task focuses on advanced Cypress concepts such as assertions, aliases, and custom commands using the SauceDemo website.

## Test File

- task2.cy.js

## Website Tested

https://www.saucedemo.com

## Test Cases Covered

### 1. Assertion Practice
- Used `should('be.visible')` to verify cart icon is visible after login
- Used `should('have.text')` to verify page title is "Products"
- Used `should('have.attr')` to verify product button attributes

### 2. Alias Practice
- Created an alias using `.as('firstProductAddBtn')`
- Reused the alias to click "Add to cart"
- Verified cart badge updates correctly

### 3. Negative Assertion
- Logged in with a locked user account
- Verified error message appears
- Closed error message
- Asserted error message no longer exists using `should('not.exist')`

## Custom Command Used

- `cy.login(username, password)`

This custom command is defined in:
```
cypress/support/commands.js
```

Example usage:
```javascript
cy.login('standard_user', 'secret_sauce');
```

## How to Run This Test

Run all tests:
```bash
npx cypress run
```

Run only Task 2 file:
```bash
npx cypress run --spec "cypress/e2e/task2.cy.js"
```

## Challenges Faced

One challenge I faced during this assignment was working with Cypress assertions and custom commands correctly. Initially, some tests failed because the elements were not properly targeted or loaded at the expected time. I solved this issue by using accurate selectors and organizing repeated login steps inside a reusable custom command in `commands.js`. Another difficulty was understanding aliases and how to reuse elements within the same test case. After practicing with `.as()` and `cy.get('@alias')`, I was able to implement alias functionality successfully. This assignment improved my understanding of Cypress End-to-End testing and test automation practices.