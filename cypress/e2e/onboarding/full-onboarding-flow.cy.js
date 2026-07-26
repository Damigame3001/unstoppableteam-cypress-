import RegisterPage from '../../pages/RegisterPage';
import LoginPage from '../../pages/LoginPage';
import OnboardingPage from '../../pages/OnboardingPage';

describe('Full Applicant Onboarding Flow', () => {
  beforeEach(() => {
    cy.viewport(1440, 900);
  });

  it('registers a new applicant, completes onboarding questions, and submits application', () => {
    cy.fixture('users').then((users) => {
      cy.generateUniqueEmail(users.validApplicant.emailPrefix, users.validApplicant.emailDomain).then((email) => {
        RegisterPage.visit();
        RegisterPage.assertLoaded();

        RegisterPage.fillRequiredApplicantFields(users.validApplicant, email)
          .fillJobPostingUrl(users.validApplicant.jobPostingUrl)
          .fillCoverLetter(users.validApplicant.coverLetter)
          .agreeToRules()
          .submit();

        OnboardingPage.assertQuestionPage(1, 'Can you share us your portfolio link', '14%')
          .answerTextQuestion(users.onboardingAnswers.portfolioLink)
          .submitQuestion();

        OnboardingPage.assertQuestionPage(2, 'Are you comfortable working in UCL time?', '29%')
          .answerRadioQuestion(users.onboardingAnswers.uclTimeComfortable)
          .submitQuestion();

        OnboardingPage.assertQuestionPage(3, 'Please specify your available working hours.', '43%')
          .answerTextQuestion(users.onboardingAnswers.availableWorkingHours)
          .submitQuestion();

        OnboardingPage.assertQuestionPage(4, 'Do you speak English ?', '57%')
          .answerRadioQuestion(users.onboardingAnswers.speaksEnglish)
          .submitQuestion();

        OnboardingPage.assertQuestionPage(5, 'Do send us a voice recording explaining your commercial experience via a shareable cloud link ?', '71%')
          .answerTextQuestion(users.onboardingAnswers.voiceRecordingLink)
          .submitQuestion();

        OnboardingPage.assertQuestionPage(6, 'Preferred communication method?', '86%')
          .answerTextQuestion(users.onboardingAnswers.preferredCommunication)
          .submitQuestion();

        OnboardingPage.assertFinalReviewPage()
          .submitApplication()
          .assertApplicationSubmitted();
      });
    });
  });

  it('logs in with approved credentials when credentials are provided', function () {
    const email = Cypress.env('USER_EMAIL');
    const password = Cypress.env('USER_PASSWORD');

    if (!email || !password) {
      cy.log('Skipping valid login because CYPRESS_USER_EMAIL and CYPRESS_USER_PASSWORD are not configured.');
      this.skip();
    }

    LoginPage.visit();
    LoginPage.fillLogin(email, password);
    LoginPage.submit();

    cy.url({ timeout: 10000 }).should('not.include', '/login');
  });
});