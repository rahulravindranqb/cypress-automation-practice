import blazeDemo from '../../PageObject/blazeDemo';


describe('Purchase details', () => {

    it('Test 5', () => {


        blazeDemo.visit();
        blazeDemo.selectCities();
        blazeDemo.chooseFlights();


        blazeDemo.inputDetails();
        cy.get("div[class='container hero-unit'] h1").should('contain.text', 'Thank you')

    });
});