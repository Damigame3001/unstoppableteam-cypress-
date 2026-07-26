import ForgotPasswordPage from '../../pages/ForgotPasswordPage';

describe('Forgot Password Page', () => {
  beforeEach(() => {
    ForgotPasswordPage.visit();
  });

  it('loads successfully with email reset form', () => {
    ForgotPasswordPage.assertLoaded();
  });

  it('navigates back to login page', () => {
    ForgotPasswordPage.clickBackToLogin();
    cy.url().should('include', '/login');
    cy.contains('Welcome Back').should('be.visible');
  });

  it('requires an email address before submitting reset request', () => {
    cy.contains('button', 'Email Password Reset Link').click({ force: true });
    cy.get('input[name="email"]').then(($input) => {
      expect($input[0].checkValidity()).to.equal(false);
    });
  });
});
