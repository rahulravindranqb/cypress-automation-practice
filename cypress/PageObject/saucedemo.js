class saucedemo {
    visit() {
        cy.visit('https://www.saucedemo.com/')
    }
    emptylogin() {
        this.visit()
        cy.get('[data-test="login-button"]').click()
    }
    invalidCredentials() {
        this.visit()
        cy.get('[data-test="username"]').type('user1')
        cy.get('[data-test="password"]').type('user@1234')
        cy.get('[data-test="login-button"]').click()
    }
    validLogin() {
        this.visit()
        cy.get('[data-test="username"]').type('standard_user')
        cy.get('[data-test="password"]').type('secret_sauce')
        cy.get('[data-test="login-button"]').click()
    }
    addToCart() {
        this.validLogin()
        cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
        cy.get('[data-test="shopping-cart-link"]').click();
    }
    removeFromCart() {
        this.addToCart()
        cy.get('#remove-sauce-labs-bike-light').click();
    }
    removeFromInventory() {
        this.validLogin()
        cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
        cy.get('[data-test="remove-sauce-labs-bike-light"]').click();
    }
    purchase() {
        this.addToCart()
        cy.get('[data-test="checkout"]').click()
        cy.get('[data-test="firstName"]').type('Mark')
        cy.get('[data-test="lastName"]').type('Boucher')
        cy.get('[data-test="postalCode"]').type('56789')
        cy.get('[data-test="continue"]').click();
        cy.get('[data-test="finish"]').click();

    }
}
export default new saucedemo