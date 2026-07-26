class RegisterPage {
  visit() {
    cy.visit('/applicants/register');
    return this;
  }

  assertLoaded() {
    cy.contains('Register to join').should('be.visible');
    cy.get('#name').should('be.visible');
    cy.get('#email').should('be.visible');
    cy.get('#upwork_profile_url').should('be.visible');
    cy.get('#cover_letter_editor .ql-editor').should('be.visible');
    cy.get('#agree_to_rules').should('exist');
    cy.contains('button', 'Continue').should('be.visible');
    return this;
  }

  assertOptionalJobFieldsVisible() {
    cy.get('#job_posting_url').should('be.visible');
    cy.get('#job_posting_name').should('be.visible');
    cy.get('#job_platform').should('be.visible');
    return this;
  }

  fillRequiredApplicantFields(applicant, uniqueEmail) {
    cy.clearAndType('#name', applicant.name);
    cy.clearAndType('#email', uniqueEmail);
    cy.clearAndType('#upwork_profile_url', applicant.upworkProfileUrl);
    return this;
  }

  fillJobPostingUrl(url) {
    cy.clearAndType('#job_posting_url', url);
    return this;
  }

  fillJobNameAndPlatform(jobName, platform) {
    cy.clearAndType('#job_posting_name', jobName);
    cy.clearAndType('#job_platform', platform);
    return this;
  }

  fillCoverLetter(text) {
    cy.fillQuillEditor(text);
    return this;
  }

  agreeToRules() {
    cy.get('#agree_to_rules').check({ force: true }).should('be.checked');
    return this;
  }

  submit() {
  cy.wait(3000);

  cy.contains('button', 'Continue')
    .scrollIntoView()
    .should('exist')
    .click({ force: true });

  return this;
}

  clickSignIn() {
  cy.contains('a', 'Sign in')
    .scrollIntoView()
    .should('be.visible')
    .click({ force: true });

  return this;
}
}

export default new RegisterPage();
