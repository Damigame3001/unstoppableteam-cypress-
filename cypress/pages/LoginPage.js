class LoginPage {
  visit() {
    cy.visit('/login');
    return this;
  }

  assertLoaded() {
    cy.contains('Welcome Back').should('be.visible');
    cy.get('#loginForm').should('exist');
    cy.get('#email').should('be.visible');
    cy.get('#password').should('be.visible');
    cy.contains('button', 'Sign in to your account').should('be.visible');
    return this;
  }

  fillLoginForm(email, password) {
    cy.clearAndType('#email', email);
    cy.clearAndType('#password', password);
    return this;
  }

  submit() {
    cy.contains('button', 'Sign in to your account').click({ force: true });
    return this;
  }

  clickRegister() {
    cy.contains('a', 'Register here').click({ force: true });
    return this;
  }

  clickForgotPassword() {
    cy.contains('a', 'Forgot password?').click({ force: true });
    return this;
  }
}

export default new LoginPage();
