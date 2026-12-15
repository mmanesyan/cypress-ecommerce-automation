# Cypress Automation Portfolio

[![Cypress E2E](https://github.com/mmanesyan/cypress-ecommerce-automation/actions/workflows/cypress.yml/badge.svg)](https://github.com/mmanesyan/cypress-ecommerce-automation/actions/workflows/cypress.yml)

This project demonstrates Cypress and JavaScript end-to-end testing against the [Automation Exercise](https://www.automationexercise.com) demo e-commerce website.

The objective is to show practical QA automation skills through readable scenarios, reusable helpers, retryable assertions, and cleanup of test accounts created during authentication flows.

## Website Under Test

<https://www.automationexercise.com>

## Technologies

- JavaScript
- Cypress 16.1.0
- Node.js and npm
- Fedora/Linux
- GitHub Actions (continuous integration)

## Test Coverage

The project contains 15 automated scenarios across four spec files. A scenario is a user workflow; each scenario contains multiple assertions that validate its result.

Authentication and registration:

- Register a new user account.
- Show an error when registering with an existing email.
- Log in with valid credentials.
- Show an error for an invalid email address.
- Show an error for an incorrect password.
- Log out successfully.

Product functionality:

- Search for an existing product.
- Search for a nonexistent product.
- Verify that search results match the search term.
- Open a product and verify its details.

Shopping cart and checkout:

- Add a product to the cart.
- Remove a product from the cart.
- Add two different products to the cart and verify their prices, quantities, and totals.
- Verify checkout address and order information before payment.
- Complete checkout using the demo site's payment flow.

The payment details are demo data for the test website. No real payment credentials are used.

## Project Structure

```text
cypress-automation/
  .github/workflows/
    cypress.yml
  cypress/
    e2e/
      login.cy.js
      product-cart-checkout.cy.js
      product-search.cy.js
      signup.cy.js
    support/
      cart.js
      commands.js
      e2e.js
      users.js
  docs/evidence/
    README.md
  cypress.config.js
  .gitignore
  LICENSE
  package.json
  package-lock.json
  README.md
```

## Installation on Fedora/Linux

Install a supported Node.js version, then install the locked dependencies:

```bash
npm ci
```

Cypress may require additional Fedora system libraries. If Cypress does not launch, follow the [official Linux prerequisites](https://docs.cypress.io/app/get-started/install-cypress#Linux-Prerequisites) for the installed browser and operating system.

## Running the Tests

Open Cypress interactively:

```bash
npm run cy:open
```

Run the complete suite in headless Chrome:

```bash
npm test
# or
npm run cy:run:chrome
```

Run Cypress in its default headless browser:

```bash
npm run cy:run
```

Run a single spec:

```bash
npx cypress run --browser chrome --spec "cypress/e2e/signup.cy.js"
```

## Continuous Integration

The [Cypress E2E workflow](.github/workflows/cypress.yml) runs the full suite headlessly (Cypress's bundled Electron browser) on GitHub Actions:

- on every push and pull request
- weekly, to catch changes on the live demo site
- on demand from the **Actions** tab (*Run workflow*)

Each run publishes a test summary on its workflow page. If a test fails, the Cypress screenshots are uploaded as the `cypress-screenshots` artifact. The badge at the top of this README shows the status of the latest run.

## Known Limitations

- The tests depend on a public demo site, so availability, shared data, advertisements, and third-party scripts can affect execution.
- Authentication scenarios create unique demo accounts and delete them through the website UI after successful flows.
- If a test fails after creating an account, a temporary account may remain because API cleanup behavior was not verified or added.

## License

This project uses the ISC license. See [`LICENSE`](LICENSE).

## Publishing Notes

Keep `package-lock.json` committed for reproducible installation with `npm ci`. Do not commit `node_modules`, Cypress videos/screenshots, downloads, local environment files, or credentials; these paths are covered by `.gitignore`.
