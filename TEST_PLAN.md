# Test Plan: Unstoppable Team Onboarding Automation

## Scope
This test plan covers Cypress automation for the public onboarding journey of the Unstoppable Team platform.

## Test Objectives
- Validate the homepage loads correctly.
- Validate Login and Register navigation.
- Validate login page fields and authentication-related UI.
- Validate applicant registration form behavior.
- Validate responsive behavior on desktop, tablet, and mobile.
- Identify issues, blockers, and areas requiring client access.

## Features Covered
- Homepage
- Login page
- Applicant registration page
- Quill cover letter editor
- Rules of Engagement section
- OAuth buttons
- Responsive layout

## Positive Test Scenarios
- User can access homepage.
- User can navigate to login page.
- User can navigate to registration page.
- Registration fields are visible and usable.
- User can enter applicant information.
- User can fill cover letter editor.
- User can check agreement checkbox.
- Login page fields are visible and usable.

## Negative Test Scenarios
- Empty login submission.
- Invalid login email format.
- Invalid login credentials.
- Empty registration submission.
- Invalid registration email format.
- Invalid Upwork profile URL format.

## Edge Cases
- Duplicate applicant email submission.
- Invalid URL values.
- Missing cover letter.
- Missing rules agreement checkbox.
- Long cover letter text.
- Mobile viewport usability.

## Responsive Testing Scope
Responsive checks are included for:
- Mobile: iphone-x
- Tablet: ipad-2
- Desktop: 1280x720

## Risks / Blockers
- Full registration submission may create real applicant records.
- Valid login requires test credentials.
- Admin approval workflow requires admin access.
- OAuth login requires third-party authentication and should not be fully automated without permission.

## What Requires Client Clarification
- Expected success message or redirect after registration.
- Whether automated test submissions are allowed on production.
- Whether a staging environment exists.
- Whether admin/test credentials can be provided.
- Expected dashboard/protected page after login.
- Full approval workflow requirements.

## Future Recommendations
- Add `data-testid` attributes for stable automation selectors.
- Provide a staging/test environment.
- Provide safe test accounts.
- Provide admin credentials for approval workflow automation.
- Define clear acceptance criteria for each onboarding step.

## Full End-to-End Onboarding Coverage

The full onboarding automation validates:

- Applicant registration form loading
- Required applicant data entry
- Cover letter entry through the Quill editor
- Agreement checkbox selection
- Registration submission
- Onboarding question 1 portfolio link
- Onboarding question 2 UCL/UK time radio answer
- Onboarding question 3 available working hours
- Onboarding question 4 English communication radio answer
- Onboarding question 5 voice recording link
- Onboarding question 6 preferred communication method
- Final application review page
- Application submission confirmation page

## Login Coverage Limitation

Valid login is dependent on approval and system-generated password delivery by email. Therefore, valid login can only be fully automated when the client provides an approved test account or credentials through environment variables.

This is handled using:

- `CYPRESS_USER_EMAIL`
- `CYPRESS_USER_PASSWORD`

If credentials are not provided, the valid login test is skipped and documented as a controlled blocker.

## Forgot Password Test Scope

- Verify forgot password page loads.
- Verify reset email input is visible.
- Verify “Email Password Reset Link” button is visible.
- Verify required email validation behavior.
- Verify “Back to login” returns users to the login page.
