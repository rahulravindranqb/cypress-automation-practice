import blazeDemo from '../../PageObject/blazeDemo';

describe('Verify Header', () => {
    it('Test 1', () => {

        blazeDemo.visit();
        // Check site title text
        cy.contains('Travel The World').should('be.visible');
        // Check for the "home" link
        cy.contains('home', { matchCase: false }).should('be.visible');
        blazeDemo.verifyHeaderLinks()
    });
});