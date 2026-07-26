import HomePage from '../../pages/HomePage';
import RegisterPage from '../../pages/RegisterPage';
import LoginPage from '../../pages/LoginPage';

describe('Responsive Checks', () => {
  const viewports = [
    ['iphone-x', 'mobile'],
    ['ipad-2', 'tablet'],
    [[1280, 720], 'desktop']
  ];

  viewports.forEach(([viewport, label]) => {
    it(`homepage renders correctly on ${label}`, () => {
      if (Array.isArray(viewport)) {
        cy.viewport(viewport[0], viewport[1]);
      } else {
        cy.viewport(viewport);
      }

      HomePage.visit();
      cy.contains('💎 MK A Team App 🚀').should('be.visible');
      cy.contains('How It Works').should('be.visible');
    });

    it(`login page remains usable on ${label}`, () => {
      if (Array.isArray(viewport)) {
        cy.viewport(viewport[0], viewport[1]);
      } else {
        cy.viewport(viewport);
      }

      LoginPage.visit();
      LoginPage.assertLoaded();
    });

    it(`registration page remains usable on ${label}`, () => {
      if (Array.isArray(viewport)) {
        cy.viewport(viewport[0], viewport[1]);
      } else {
        cy.viewport(viewport);
      }

      RegisterPage.visit();
      RegisterPage.assertLoaded();
    });
  });
});
