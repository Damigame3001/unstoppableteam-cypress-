class ForgotPasswordPage {
  visit() {
    cy.visit('/forgot-password');
    return this;
  }

  assertLoaded() {
    cy.contains('Forgot your password?').should('be.visible');
    cy.get('form[action*="/forgot-password"]').should('exist');
    cy.get('input[name="email"]').should('be.visible');
    cy.contains('button', 'Email Password Reset Link').should('be.visible');
    cy.contains('a', 'Back to login')
      .should('be.visible')
      .and('have.attr', 'href')
      .and('include', '/login');
    return this;
  }

  submitEmail(email) {
    cy.clearAndType('input[name="email"]', email);
    cy.contains('button', 'Email Password Reset Link').click({ force: true });
    return this;
  }

  clickBackToLogin() {
    cy.contains('a', 'Back to login').click({ force: true });
    return this;
  }
}

export default new ForgotPasswordPage();
