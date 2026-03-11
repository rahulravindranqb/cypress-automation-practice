import parabank from "../../PageObject/parabank";

describe('Verify login', () => {
    it('1.Add test to verify login validation message (Try to login without entering any credentials)', () => {
        parabank.emptylogin()
        cy.contains('Please enter a username and password.').should('be.visible')
    })
    it('2. Verify login success', () => {
        parabank.login()
    })
})
describe('User creation', () => {
    it('2.Verify user creation', () => {
        parabank.createUser()

    })
})
describe('Savings account creation', () => {
    it(' 3. Verify savings account creation', () => {
        parabank.savingsAccount()
        cy.contains('Congratulations, your account is now open.').should('be.visible')

    })
})
describe('Transfer funds', () => {
    it('4. Verify transfer funds', () => {
        parabank.transferFunds()
        cy.get('#showResult h1.title').contains('Transfer Complete!').should('be.visible')
        cy.get('#amountResult').should('contain.text', '100').and('be.visible');
    })
})
describe('Bill payment', () => {
    it('5. Verify bill payment feature', () => { 
        parabank.billPayment()
    })
})
describe('Update contact', () => {
    it('6. Verify contact info update', () => {
        parabank.updateContact()
        cy.contains('Profile Updated').should('be.visible')
    })
})
describe('logout',()=>{
    it('7. Verify logout',()=>{
        parabank.logout()
        cy.contains('Customer Login').should('be.visible')
    })
})
