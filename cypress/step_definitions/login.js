//import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps';
const { Given, When, Then } = require('cypress-cucumber-preprocessor/steps');

const loginPage = {
    usernameField: '[data-test="username"]',
    passwordField: '[data-test="password"]',
    loginButton: '.btn_action',
    errorMessage: '[data-test="error"]',
    appLogo: '.app_logo',
    footerCopy: '.footer_copy',
};

// Given Steps
Given('I navigate to the login page', () => {
    cy.visit('https://www.saucedemo.com/');
});

// When Steps
When('I log in with username {string} and password {string}', (username, password) => {
    cy.get(loginPage.usernameField).type(username);
    cy.get(loginPage.passwordField).type(password);
    cy.get(loginPage.loginButton).click();
});

// Then Steps
Then('I should be redirected to the inventory page', () => {
    cy.url().should('include', '/inventory.html');
});

Then('I should see a locked out or invalid credentials error message', () => {
    cy.get(loginPage.errorMessage).should('be.visible');
    // Assertion for specific error content
    cy.get(loginPage.errorMessage).should('include.text', 'Epic sadface');
});

// **2. Verify Header and Footer after login**
Then('the header and footer should be visible', () => {
    // Header Assertion (No IDs used)
    cy.get(loginPage.appLogo).should('have.text', 'Swag Labs');
    
    // Footer Assertion (No IDs used)
    cy.get(loginPage.footerCopy).should(
      'have.text', 
      '© 2025 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy'
    );
});