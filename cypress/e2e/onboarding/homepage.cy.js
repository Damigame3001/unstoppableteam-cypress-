import HomePage from '../../pages/HomePage';

describe('Homepage', () => {
  beforeEach(() => {
    HomePage.visit();
  });

  it('loads with main content and public sections', () => {
    HomePage.assertLoaded();
    HomePage.assertMainSectionsVisible();
  });

  it('navigates to login page', () => {
    HomePage.clickLogin();
    cy.url().should('include', '/login');
    cy.contains('Welcome Back').should('be.visible');
  });

  it('navigates to registration page', () => {
    HomePage.clickRegister();
    cy.url().should('include', '/applicants/register');
    cy.contains('Register to join').should('be.visible');
    cy.get('#name').should('be.visible');
  });
});
