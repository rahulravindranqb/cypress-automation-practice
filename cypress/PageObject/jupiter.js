const testdata = require('../fixtures/DeliveryAddress.json')
class jupiter {
    visit() {
        cy.visit('https://jupiter.cloud.planittesting.com/#/shop')
    }

    checkNavigation() {
        //cy.contains('a', 'Home').click();
        cy.get('a[href="#/home"]').click();
        cy.get('a[href="#/shop"]').click();
        cy.get('a[href="#/contact"]').click();
    }

    addtocart() {
        //Click on buy (add more than one item)
        cy.contains('h4', 'Teddy Bear').parents('li.product').find('.btn-success').click();
        cy.contains('h4', 'Smiley Bear').parents('li.product').find('.btn-success').click();

        cy.get('a[href="#/cart"]').click();
    }

    //remove items from cart ... Remove Teddy Bear
    removeItems() {
        cy.contains('td', 'Teddy Bear').parents('tr').find('.btn-danger').click();
        cy.contains('.btn-success', 'Yes').click();
    }
    //Verify Empty cart option
    emptyCart() {
        cy.get('.btn-danger').contains('Empty Cart').click();
        cy.get('a[ng-click="empty()"]').click();

    }

    checkout() {
        this.visit()
        this.addtocart()
        cy.get('.btn-checkout').click();
        //Save and get the delivery details from a JSON file
        cy.get('#forename').type(testdata.Forename);
        cy.get('#surname').type(testdata.Surname);
        cy.get('#email').type(testdata.Email);
        cy.get('#telephone').type(testdata.Telephone);
        cy.get('#address').type(testdata.Address);
        cy.get('#cardType').type(testdata.CardType);
        cy.get('#card').type(testdata.CardNumber);
        cy.get('#checkout-submit-btn').click();
        cy.wait(5000)
    }

}
export default new jupiter