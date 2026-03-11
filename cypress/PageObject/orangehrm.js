
class orangehrm {
    visit() {
        cy.visit('https://opensource-demo.orangehrmlive.com/')
        //cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        //cy.wait(5000)
    }

    login() {
        this.visit()
        cy.get('[name="username"]').type('Admin')
        cy.get('[name="password"]').type('admin123')
        cy.get('.orangehrm-login-button').click();
    }
    emptyLogin() {
        this.visit()
        cy.get('.orangehrm-login-button').click();
    }
    invalidUsername() {
        this.visit()
        cy.get('[name="username"]').type('Administrator')
        cy.get('[name="password"]').type('admin123')
        cy.get('.orangehrm-login-button').click();
    }
    invalidPassword() {
        this.visit()
        cy.get('[name="username"]').type('Admin')
        cy.get('[name="password"]').type('admin555')
        cy.get('.orangehrm-login-button').click();
    }
    verifyOptions() {
        this.visit()
        this.login()
        cy.readFile('cypress/fixtures/LHS.csv').then((data) => {
            const rows = data.split('\n').slice(1); // remove header row
            const fields = rows.map(row => row.trim()).filter(Boolean); // get non-empty field names

            // Check each field
            fields.forEach((field) => {
                cy.contains(field, { matchCase: false }).should('exist');
            });
        })
    }
    leaveToday() {
        this.visit()
        this.login()
        cy.wait(7000)

        // Step 1: Check if the "No employees on leave today" element exists.
        const leaveCardSelector = '.orangehrm-leave-card'
        const employeeItemSelector = '.orangehrm-leave-card-emp-name'
        const noDataText = 'No employees on leave today'

        cy.get('body').then(($body) => {

            // Check if the leave card element is present in the DOM using jQuery's .length.
            if ($body.find(leaveCardSelector).length) {

                // 1. Get the leave card container.
                cy.get(leaveCardSelector)
                    // 2. Find ALL the individual employee items within it.
                    .find(employeeItemSelector)
                    // 3. Assert that at least one employee item exists.
                    .should('have.length.at.least', 1)
                    // OPTIONAL: Iterate and log the dynamic names for verification/debugging
                    .each(($employee) => {
                        const name = $employee.text().trim();
                        cy.log(`Employee on Leave: ${name}`);
                        // You can add more assertions here, e.g., expect the name to not be empty
                        expect(name).to.not.be.empty;
                    });

            } else {

                // --- CASE 2: WIDGET IS ABSENT (Implies no employees on leave) ---
                cy.contains(noDataText).should('be.visible')
                cy.log("No employees on leave today")
            }
        });

    }

    verifyFunctionalities() {
        this.visit()
        this.login()
        cy.wait(10000)
        cy.fixture('functionalities').then((griddata) => {
            cy.get('.oxd-text--p').eq(0).should('have.text', griddata.time);
            cy.contains('p', griddata.action).should('be.visible')
            cy.contains('p', griddata.quick).should('be.visible')
            cy.contains('p', griddata.buzz).should('be.visible')
            cy.contains('p', griddata.leave).should('be.visible')
            cy.contains('p', griddata.empds).should('be.visible')
            cy.contains('p', griddata.empdl).should('be.visible')
        });
    }
    logout() {
        this.visit()
        this.login()
        cy.wait(10000)
        cy.get('.oxd-userdropdown-tab').click();
        cy.get('a[href="/web/index.php/auth/logout"]').click();

    }



}
export default new orangehrm