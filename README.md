# Unstoppable Team Onboarding Cypress Automation

## Project Overview
This project contains Cypress end-to-end automation tests for the onboarding flow of:

https://unstoppableteam.online

The test suite validates the public homepage, login flow, applicant registration page, and responsive behavior across desktop, tablet, and mobile viewports.

## Tools Used
- Cypress
- JavaScript
- Page Object Model
- Fixtures
- Environment variables

## Folder Structure

```text
cypress/
  e2e/
    onboarding/
      homepage.cy.js
      registration.cy.js
      login.cy.js
      responsive.cy.js
  fixtures/
    users.json
  support/
    commands.js
    e2e.js
  pages/
    HomePage.js
    RegisterPage.js
    LoginPage.js
cypress.config.js
package.json
README.md
TEST_PLAN.md
.gitignore
.env.example
```

## Setup Instructions

Install dependencies:

```bash
npm install
```

Open Cypress in headed mode:

```bash
npm run cy:open
```

Run tests headlessly:

```bash
npm run cy:run
```

Run all tests:

```bash
npm test
```

## Environment Variables
Create a `.env` file in the project root if valid login credentials are provided.

Example:

```env
CYPRESS_USER_EMAIL=testuser@example.com
CYPRESS_USER_PASSWORD=Password123
```

The valid login test is currently skipped until real test credentials are provided by the client.

## Test Coverage

### Homepage
- Homepage loads successfully
- Logo/title validation
- Login and Register CTA validation
- Public content sections validation
- Navigation to Login and Registration pages

### Login
- Login page loads successfully
- Email/password field validation
- Empty form validation behavior
- Invalid email validation behavior
- Invalid credentials behavior
- Password visibility toggle
- Forgot password link
- Register link
- GitHub and Google OAuth button route validation

### Registration
- Registration page loads successfully
- Required field visibility
- Optional job information field visibility
- Rules of Engagement visibility
- Quill cover letter editor interaction
- Character counter validation
- Agreement checkbox validation
- Invalid email behavior
- Invalid Upwork URL behavior
- Sign in link navigation

### Responsive
- Homepage, Login, and Registration pages checked on:
  - Mobile
  - Tablet
  - Desktop

## Assumptions
- The live site is used as the test environment.
- Real applicant creation is skipped until the client confirms it is safe to submit test data.
- OAuth login is not fully tested because Google/GitHub authentication requires real third-party access.
- Admin approval and protected pages require client-provided credentials or admin access.

## Known Limitations / Blockers
- Valid login flow requires real test credentials.
- Full registration submission is skipped to avoid creating real applicant records without permission.
- Admin approval workflow cannot be automated without admin access.
- Some validation messages may be server-side and only visible after submission.

## Failure Handling
- Tests should not be forced to pass artificially.
- Failed tests may indicate real application issues, missing access, or unclear expected behavior.
- Cypress automatically captures screenshots on test failure.
- Cypress videos are enabled for test runs.

## Future Recommendations
- Add `data-testid` attributes to important UI elements.
- Provide test credentials for full login automation.
- Provide a staging environment for safe registration submission testing.
- Provide admin credentials to automate approval workflows.

## Full Onboarding Flow

The file `cypress/e2e/onboarding/full-onboarding-flow.cy.js` covers the live end-to-end applicant journey:

1. Register a new applicant with a unique generated email.
2. Fill required applicant details.
3. Submit the registration form.
4. Answer onboarding question 1: portfolio link.
5. Answer onboarding question 2: UCL/UK time availability.
6. Answer onboarding question 3: available working hours.
7. Answer onboarding question 4: English communication.
8. Answer onboarding question 5: voice recording link.
9. Answer onboarding question 6: preferred communication method.
10. Submit the final application.
11. Validate the “Application Submitted!” confirmation screen.

### Important Login Note

The application states that after submission, the team reviews the applicant and, if approved, the system generates a secure password and sends it by email. Because of that, the newly registered applicant cannot be logged in immediately unless approved credentials are available.

The login automation is included and will run only when these environment variables are provided:

```env
CYPRESS_USER_EMAIL=approved-user@example.com
CYPRESS_USER_PASSWORD=ApprovedPassword123
```

If these values are not configured, the valid login test is skipped intentionally. This is professional behavior because login depends on application approval and system-generated credentials.

## Run the Full Flow

```bash
npm run cy:open
```

Then select:

```bash
full-onboarding-flow.cy.js
```

Or run headlessly:

```bash
npx cypress run --spec "cypress/e2e/onboarding/full-onboarding-flow.cy.js"
```

## Forgot Password Coverage

The suite includes `forgot-password.cy.js`, which verifies that the forgot password page opens successfully, displays the email reset form, shows the reset button, and provides a working back-to-login link.

## Environment File

The `.env` file is intentionally not included in the submitted project for security reasons. Create it manually in the project root using `.env.example` as a guide:

```env
CYPRESS_USER_EMAIL=approveduser@example.com
CYPRESS_USER_PASSWORD=Password123
```

Valid login requires an approved applicant account and the system-generated password sent by email after approval.
