import blazeDemo from '../../PageObject/blazeDemo';

describe('Choose flight', () => {

    it('Test 3', () => {

        cy.fixture('cities.json').then((data) => {
            blazeDemo.visit();
            blazeDemo.selectCities();
            blazeDemo.chooseFlights();


        })

    });
});
