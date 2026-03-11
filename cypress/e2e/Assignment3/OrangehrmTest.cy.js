import orangehrm from "../../PageObject/orangehrm";

describe('Add test to verify login functionality', () => {
    it('Login with valid credentials', () => {
        orangehrm.login()
        //cy.contains('Dashboard').should('exist')
        //cy.contains('Dashboard').should('be.visible');
        cy.get('.oxd-topbar-header-breadcrumb-module').contains('Dashboard').should('be.visible')
    })
    it('Empty login', () => {
        orangehrm.emptyLogin()
        cy.contains('Required').should('be.visible')
    })
    it('Invalid Username, valid password', () => {
        orangehrm.invalidUsername()
        cy.contains('Invalid credentials').should('be.visible')
    })
    it('Valid Username, invalid password', () => {
        orangehrm.invalidPassword()
        cy.contains('Invalid credentials').should('be.visible')
    })
})
describe('2. Verify options available in LHS', () => {
    it('Verify options', () => {
        orangehrm.verifyOptions()
    })
})
describe('3. Verify Employees on Leave Today', () => {
    it('Employees on leave today', () => {
        orangehrm.leaveToday()
    })
})
describe('4. Verify functionalities available in orangehrm-dashboard-grid', () => {
    it('Verify functionalities available in orangehrm-dashboard-grid', () => {
        orangehrm.verifyFunctionalities()

    })
})
describe(' 5. Verify Logout option',()=>{
    it('Logout',()=>{
        orangehrm.logout()
        cy.get('.orangehrm-login-title').should('have.text','Login')
        
    })
})