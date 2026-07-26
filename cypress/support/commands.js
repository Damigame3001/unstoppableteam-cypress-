Cypress.Commands.add('generateUniqueEmail', (prefix = 'damilola.qa', domain = 'example.com') => {
  return cy.wrap(`${prefix}+${Date.now()}@${domain}`, { log: false });
});

Cypress.Commands.add('clearAndType', (selector, text) => {
  cy.get(selector)
    .should('be.visible')
    .clear({ force: true })
    .type(text, { force: true });
});

Cypress.Commands.add('fillQuillEditor', (text) => {
  cy.get('#cover_letter_editor .ql-editor')
    .should('be.visible')
    .click({ force: true })
    .type('{selectall}{backspace}', { force: true })
    .type(text, { delay: 0, force: true });

  cy.get('#cover_letter')
  .invoke('val', text)
  .trigger('input', { force: true })
  .trigger('change', { force: true });
});

Cypress.Commands.add('stubBrokenDevAssets', () => {
  cy.intercept({ url: /:5173\/|@vite\//i }, (req) => {
    req.reply({
      statusCode: 200,
      body: req.url.includes('.css') ? '/* css */' : '/* js */'
    });
  });
});

Cypress.Commands.add('loginWithCredentials', (email, password) => {
  cy.visit('/login');
  cy.get('#email').should('be.visible').clear({ force: true }).type(email, { force: true });
  cy.get('#password').should('be.visible').clear({ force: true }).type(password, { force: true, log: false });
  cy.contains('button', 'Sign in to your account').click({ force: true });
});
