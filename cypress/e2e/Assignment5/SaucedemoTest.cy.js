import saucedemo from "../../PageObject/saucedemo";

describe('1.Add test to verify login', () => {
    it('Empty login', () => {
        saucedemo.emptylogin()
    })
    it('Invalid credentials', () => {
        saucedemo.invalidCredentials()
    })
    it('Valid Credentials', () => {
        saucedemo.validLogin()
    })
})
describe('2. Verify header and footer after login', () => {
    it('Verify header and footer after login', () => {
        saucedemo.validLogin()
        cy.get('.app_logo').should('have.text', 'Swag Labs')
        cy.get('.footer_copy').should('have.text', '© 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy');

    })
})
describe(' 3. Verify sorting', () => {
    it('Ascending order Sort by Name', () => {
        saucedemo.validLogin()
        cy.get('[data-test="product-sort-container"]').select('az');
    })
    it('Descending order Sort by Name', () => {
        saucedemo.validLogin()
        cy.get('[data-test="product-sort-container"]').select('za');
    })
    it('Ascending order Sort by Price', () => {
        saucedemo.validLogin()
        cy.get('[data-test="product-sort-container"]').select('lohi');
    })
    it('Descending order Sort by Price', () => {
        saucedemo.validLogin()
        cy.get('[data-test="product-sort-container"]').select('hilo');
    })
})
describe('4. Verify add to cart', () => {
    it('Add to cart', () => {
        saucedemo.addToCart()
    })
})
describe('5. Verify remove from inventory page', () => {
    it('Remove from inventory page', () => {
        saucedemo.removeFromInventory()
    })
})
describe('6. Verify remove from cart',()=>{
    it('Remove from cart',()=>{
        saucedemo.removeFromCart()
    })
})
describe('7. Verify purchase path',()=>{
    it('Purchase path',()=>{
        saucedemo.purchase()
    })
})