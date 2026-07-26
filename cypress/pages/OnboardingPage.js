class OnboardingPage {
  assertQuestionPage(questionNumber, expectedQuestionText, expectedProgress) {
    cy.url().should('include', `/applicants/onboarding/question/${questionNumber}`);
    cy.get('#onboarding-form').should('exist');
    cy.contains(expectedQuestionText).should('be.visible');
    if (expectedProgress) {
      cy.contains(expectedProgress).should('be.visible');
    }
    return this;
  }

  answerTextQuestion(answer) {
    cy.get('#answer')
      .should('be.visible')
      .clear({ force: true })
      .type(answer, { force: true });
    return this;
  }

  answerRadioQuestion(value = 'yes') {
    cy.get(`input[type="radio"][name="answer"][value="${value}"]`)
      .check({ force: true })
      .should('be.checked');
    return this;
  }

  clickNext() {
    cy.contains('button', 'Next Question').click({ force: true });
    return this;
  }

  submitQuestion() {
  cy.wait(2000);

  cy.contains('button', 'Next Question')
    .scrollIntoView()
    .click({ force: true });

  return this;
}

  assertFinalReviewPage() {
    cy.contains('All set!').should('be.visible');
    cy.contains("You've answered all the questions").should('be.visible');
    cy.contains('Submit Application').should('be.visible');
    return this;
  }

  submitApplication() {
  cy.wait(2000);

  cy.contains('button', 'Submit Application')
    .scrollIntoView()
    .click({ force: true });

  return this;
}

  assertApplicationSubmitted() {
    cy.contains('Application Submitted!', { timeout: 10000 }).should('be.visible');
    cy.contains('What happens next?').should('be.visible');
    cy.contains('Application Review').should('be.visible');
    cy.contains('Email Notification').should('be.visible');
    cy.contains('Secure Login Setup').should('be.visible');
    cy.contains('Platform Access').should('be.visible');
    return this;
  }
}

export default new OnboardingPage();
