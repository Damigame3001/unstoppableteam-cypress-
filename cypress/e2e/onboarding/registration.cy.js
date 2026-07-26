import RegisterPage from '../../pages/RegisterPage';

describe('Registration Page', () => {
  beforeEach(() => {
    cy.viewport(1440, 900);
    RegisterPage.visit();
  });

  it('loads successfully with required and optional fields', () => {
    RegisterPage.assertLoaded();
    RegisterPage.assertOptionalJobFieldsVisible();
    cy.contains('Rules of Engagement').should('be.visible');
    cy.contains('I agree to the rules of engagement.').should('be.visible');
  });

  it('allows applicant to fill form using Job Posting URL', () => {
    cy.fixture('users').then((users) => {
      cy.generateUniqueEmail(users.validApplicant.emailPrefix, users.validApplicant.emailDomain).then((email) => {
        RegisterPage.fillRequiredApplicantFields(users.validApplicant, email)
          .fillJobPostingUrl(users.validApplicant.jobPostingUrl)
          .fillCoverLetter(users.validApplicant.coverLetter)
          .agreeToRules();

        cy.get('#cover-letter-count').should('not.contain', '0 / 1000');
      });
    });
  });

  it('allows applicant to fill form using Job Name and Platform', () => {
    cy.fixture('users').then((users) => {
      cy.generateUniqueEmail(users.validApplicant.emailPrefix, users.validApplicant.emailDomain).then((email) => {
        RegisterPage.fillRequiredApplicantFields(users.validApplicant, email)
          .fillJobNameAndPlatform(users.validApplicant.jobPostingName, users.validApplicant.jobPlatform)
          .fillCoverLetter(users.validApplicant.coverLetter)
          .agreeToRules();
      });
    });
  });

  it('shows validation behavior for empty required fields', () => {
    RegisterPage.submit();

    cy.get('#name').then(($input) => {
      expect($input[0].value).to.equal('');
    });
  });

  it('shows validation behavior for invalid email format', () => {
    cy.fixture('users').then((users) => {
      cy.get('#email')
        .scrollIntoView()
        .clear({ force: true })
        .type(users.invalidEmailFormats.registrationEmail, { force: true });

      RegisterPage.submit();

      cy.get('#email').then(($input) => {
        expect($input[0].checkValidity()).to.equal(false);
      });
    });
  });

  it('shows validation behavior for invalid Upwork URL format', () => {
    cy.fixture('users').then((users) => {
      cy.get('#upwork_profile_url')
        .scrollIntoView()
        .clear({ force: true })
        .type(users.invalidApplicant.upworkProfileUrl, { force: true });

      RegisterPage.submit();

      cy.get('#upwork_profile_url').then(($input) => {
        expect($input[0].checkValidity()).to.equal(false);
      });
    });
  });

  it('redirects to login page from Sign in link', () => {
    RegisterPage.clickSignIn();

    cy.url().should('include', '/login');
    cy.contains('Welcome Back').should('be.visible');
  });

  it.skip('submits valid registration end-to-end', () => {
    // Skipped by default because submission may create real applicant records.
    // Enable only when client approves using test data in the live environment.

    cy.fixture('users').then((users) => {
      cy.generateUniqueEmail(users.validApplicant.emailPrefix, users.validApplicant.emailDomain).then((email) => {
        RegisterPage.fillRequiredApplicantFields(users.validApplicant, email)
          .fillJobPostingUrl(users.validApplicant.jobPostingUrl)
          .fillCoverLetter(users.validApplicant.coverLetter)
          .agreeToRules()
          .submit();

        cy.url().should('not.include', '/applicants/register');
      });
    });
  });
});