import jupiter from "../../PageObject/jupiter";

describe('Assignment 2', () => {
    it('1.Add test to verify header functionalities', () => {
        jupiter.visit()
        //check navigation
        jupiter.checkNavigation()
        cy.go('back')

        //verify header names
        cy.contains('Home').should('be.visible');
        cy.contains('Shop').should('be.visible');
        cy.contains('Contact').should('be.visible');

    })
    it('2.Add to cart', () => {
        jupiter.visit()
        jupiter.addtocart()

        //Confirm that selected items are added to the cart
        cy.get('td.ng-binding').contains('Teddy Bear')
        cy.get('td.ng-binding').contains('Smiley Bear')

        //Confirm cart count
        const expectedCount = 2
        cy.get('a[href="#/cart"]').should('be.visible').should('contain.text', expectedCount.toString());

    })
    it('3.Verify remove functionality in cart', () => {
        jupiter.visit()
        jupiter.addtocart()
        jupiter.removeItems()
    })
    it('4. Verify Empty cart option', () => {
        jupiter.visit()
        jupiter.addtocart()
        jupiter.emptyCart()
        cy.contains('Your cart is empty').should('be.visible');
        cy.get('a[href="#/cart"]').should('be.visible').should('contain.text', 0);
    })
    it('5. Verify checkout', () => {
        jupiter.checkout()

        //Confirm validation messages
        cy.contains('your order has been accepted').should('be.visible');
    })
})