const cityelements = require('../fixtures/cities.json')

class blazeDemo {
    visit() {
        cy.visit('https://blazedemo.com/')
    }

    //verify header links 
    verifyHeaderLinks() {

        cy.get('[href="index.php"]').click();
        cy.screenshot();
        cy.go('back');
        cy.get('[href="home"]').click();


    }
    //Verify departure and destination cities selected
    selectCities() {
        cy.fixture('cities').then((cityData) => {
            const departure = cityData.departureCity;
            const destination = cityData.destinationCity;

            // Select cities and click Find Flights
            cy.get('select[name="fromPort"]').select(departure);
            cy.get('select[name="toPort"]').select(destination);
            cy.get('input[type="submit"][value="Find Flights"]').click();

            // Verify "Choose This Flight" — check selected cities appear in From and To
            cy.get('h3').should('contain.text', departure).and('contain.text', destination);

        });
    }
    //Verify choose this flight
    chooseFlights() {
        cy.get('tr:nth-child(1) input.btn').click();

    }

    //verify elements present in purchase page
    verifyElements() {
        
        cy.readFile('cypress/fixtures/fields.csv').then((data) => {
            const rows = data.split('\n').slice(1); // remove header row
            const fields = rows.map(row => row.trim()).filter(Boolean); // get non-empty field names

            // Check each field
            fields.forEach((field) => {
                cy.contains(field, { matchCase: false }).should('exist');
            });
        })
    }
    //input purchase details
    inputDetails() {
        cy.get('#inputName').type('Rahul')
        cy.get('#address').type('Neendisseril')
        cy.get('#city').type('Changanassery')
        cy.get('#state').type('Kerala')
        cy.get('#zipCode').type('686105')
        cy.get('[name="cardType"]').select('amex');
        cy.get('#creditCardNumber').type('830****90')
        cy.get('#creditCardMonth').clear()
        cy.get('#creditCardMonth').type('10')
        cy.get('#creditCardYear').clear()
        cy.get('#creditCardYear').type('2025')
        cy.get('#nameOnCard').type('RAHUL RAVINDRAN')
        cy.get('input.btn').click();

    }
}

export default new blazeDemo();