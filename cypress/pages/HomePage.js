class HomePage {
  visit() {
    cy.visit('/');
    return this;
  }

  assertLoaded() {
    cy.contains('💎 MK A Team App 🚀').should('be.visible');
    cy.contains('Your Job Questions,').should('be.visible');
    cy.contains('Answered in One Place').should('be.visible');
    cy.contains('a', 'Login').should('be.visible');
    cy.contains('a', 'Register to Join').should('be.visible');
    return this;
  }

  assertMainSectionsVisible() {
    cy.contains('Important Note').should('be.visible');
    cy.contains('Why Use This Platform?').should('be.visible');
    cy.contains('How It Works').should('be.visible');
    return this;
  }

  clickLogin() {
    cy.contains('a', 'Login').first().click({ force: true });
    return this;
  }

  clickRegister() {
    cy.contains('a', 'Register to Join').first().click({ force: true });
    return this;
  }
}

export default new HomePage();
