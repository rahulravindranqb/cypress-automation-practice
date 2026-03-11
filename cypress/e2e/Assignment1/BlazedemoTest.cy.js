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
describe('Select Cities', () => {
    it('Test 2', () => {

        blazeDemo.visit();
        blazeDemo.selectCities();
    });
});
describe('Choose flight', () => {

    it('Test 3', () => {

        cy.fixture('cities.json').then((data) => {
            blazeDemo.visit();
            blazeDemo.selectCities();
            blazeDemo.chooseFlights();


        })

    });
});
describe('Purchase Page', () => {

    it('Test 4', () => {

        blazeDemo.visit();
        blazeDemo.selectCities();
        blazeDemo.chooseFlights();
        blazeDemo.verifyElements();

    });
});
describe('Purchase details', () => {

    it('Test 5', () => {


        blazeDemo.visit();
        blazeDemo.selectCities();
        blazeDemo.chooseFlights();


        blazeDemo.inputDetails();
        cy.get("div[class='container hero-unit'] h1").should('contain.text', 'Thank you')

    });
});