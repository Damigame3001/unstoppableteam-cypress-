import LoginPage from '../../pages/LoginPage';

describe('Login Page', () => {
  beforeEach(() => {
    LoginPage.visit();
  });

  it('loads successfully with required fields', () => {
    LoginPage.assertLoaded();
    cy.contains('Sign in with GitHub').should('be.visible');
    cy.contains('Sign in with Google').should('be.visible');
  });

  it('redirects to forgot password page and verifies it loads', () => {
    LoginPage.clickForgotPassword();
    cy.url().should('include', '/forgot-password');
    cy.contains('Forgot your password?').should('be.visible');
    cy.get('input[name="email"]').should('be.visible');
    cy.contains('button', 'Email Password Reset Link').should('be.visible');
  });

  it('redirects to registration page', () => {
    LoginPage.clickRegister();
    cy.url().should('include', '/applicants/register');
    cy.contains('Register to join').should('be.visible');
  });

  it('shows validation behavior for empty form submission', () => {
    LoginPage.submit();
    cy.get('#email').then(($input) => {
      expect($input[0].checkValidity()).to.equal(false);
    });
  });

  it('shows validation behavior for invalid email format', () => {
    cy.fixture('users').then((users) => {
      cy.get('#email').type(users.invalidEmailFormats.loginEmail);
      cy.get('#password').type(users.invalidLogin.password);
      LoginPage.submit();
      cy.get('#email').then(($input) => {
        expect($input[0].checkValidity()).to.equal(false);
      });
    });
  });

  it('handles invalid credentials without logging in', () => {
    cy.fixture('users').then((users) => {
      LoginPage.fillLoginForm(users.invalidLogin.email, users.invalidLogin.password);
      LoginPage.submit();
      cy.url().should('include', '/login');
    });
  });

  it('validates OAuth buttons have correct redirect URLs', () => {
    cy.contains('a', 'Sign in with GitHub')
      .should('have.attr', 'href')
      .and('include', '/auth/github/redirect');

    cy.contains('a', 'Sign in with Google')
      .should('have.attr', 'href')
      .and('include', '/auth/google/redirect');
  });

  it('toggles password visibility', () => {
    cy.get('#password').should('have.attr', 'type', 'password');
    cy.get('button[onclick*="togglePassword"]').click({ force: true });
    cy.get('#password').should('have.attr', 'type', 'text');
  });

  it.skip('logs in with valid credentials from environment variables', () => {
    // Requires valid client-provided credentials.
    const email = Cypress.env('USER_EMAIL');
    const password = Cypress.env('USER_PASSWORD');

    LoginPage.fillLoginForm(email, password);
    LoginPage.submit();

    // Update assertion once dashboard/protected destination is confirmed.
    cy.url().should('not.include', '/login');
  });
});
