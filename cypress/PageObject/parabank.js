class parabank {
    csvFilePath = 'cypress/fixtures/UserBillDetails.csv';

    visit() {
        cy.visit("https://parabank.parasoft.com/")
    }

    emptylogin() {
        this.visit()
        //cy.get('#loginPanel [name="username"]').click();
        //cy.get('#loginPanel [name="password"]').click();
        cy.get('#loginPanel input.button').click();
    }
    login() {
        this.visit()
        cy.get('#loginPanel [name="username"]').type('tester')
        cy.get('#loginPanel [name="password"]').type('Test@1234')
        cy.get('#loginPanel input.button').click();
    }

    createUser() {
        this.visit()
        cy.get('a[href="register.htm"]').click()
        cy.fixture('userDetails').then((userdata) => {
            cy.get('[name="customer.firstName"]').type(userdata.Fname)
            cy.get('[name="customer.lastName"]').type(userdata.Lname)
            cy.get('[name="customer.address.street"]').type(userdata.Address)
            cy.get('[name="customer.address.city"]').type(userdata.City)
            cy.get('[name="customer.address.state"]').type(userdata.State)
            cy.get('[name="customer.address.zipCode"]').type(userdata.Zip)
            cy.get('[name="customer.phoneNumber"]').type(userdata.Ph)
            cy.get('[name="customer.ssn"]').type(userdata.SSN)
            cy.get('[name="customer.username"]').type(userdata.Uname)
            cy.get('[name="customer.password"]').type(userdata.Pword)
            cy.get('[name="repeatedPassword"]').type(userdata.Confirm)

            cy.get('#customerForm input.button').click();

            cy.get('h1.title').should('have.text', "Welcome " + userdata.Uname)

        })


    }
    savingsAccount() {
        this.login()
        //this.createUser()
        cy.get('#leftPanel a[href="openaccount.htm"]').click();
        cy.get('#type').select('1');
        cy.wait(5000)
        cy.get('#openAccountForm input.button').click();

    }
    transferFunds() {
        // this.createUser()
        this.login()

        cy.get('#leftPanel a[href="transfer.htm"]').click();
        cy.get('[name="input"]').type('100');
        cy.wait(3000)
        //cy.get('#fromAccountId').select('19782');
        cy.get('#transferForm input.button').click();
    }

    billPayment() {
        this.login()

        // this.createUser()
        // Use cy.task() to run the Node.js CSV parsing function
        cy.task('parseCsv', this.csvFilePath).then((paymentDataArray) => {

            //  want the first row of data
            const paymentDetails = paymentDataArray[0];

            // NOTE: Property names (e.g., 'PayeeName', 'Amount') come directly from your CSV header row.
            const {
                PayeeName,
                Address,
                City,
                State,
                ZipCode,
                Phone,
                Account,
                VerifyAccount,
                Amount
            } = paymentDetails;

            cy.get('#leftPanel a[href="billpay.htm"]').click(); // Navigate to the bill payment page

            // --- Interaction: Fill out the form fields ---
            cy.get('#billpayForm [name="payee.name"]').type(PayeeName)
            cy.get('#billpayForm [name="payee.address.street"]').type(Address)
            cy.get('#billpayForm [name="payee.address.city"]').type(City)
            cy.get('#billpayForm [name="payee.address.state"]').type(State)
            cy.get('#billpayForm [name="payee.address.zipCode"]').type(ZipCode)
            cy.get('#billpayForm [name="payee.phoneNumber"]').type(Phone)
            cy.get('#billpayForm [name="payee.accountNumber"]').type(Account)
            cy.get('#billpayForm [name="verifyAccount"]').type(VerifyAccount)
            cy.get('#billpayForm [name="amount"]').type(Amount)


            cy.get('#billpayForm input.button').click();
            // --- Verification (Step 5c) ---

            //cy.contains(Account).should('be.visible')
            cy.contains(Amount).should('be.visible')

        });
    }
    updateContact() {
        this.login()

        cy.get('#leftPanel a[href="updateprofile.htm"]').click();
        cy.get('[name="customer.lastName"]').clear();
        cy.get('[name="customer.lastName"]').type('Tester');

        cy.get('#updateProfileForm input.button').click();

    }
    logout() {
        //this.createUser()
        this.login()
        cy.get('#leftPanel a[href="logout.htm"]').click();
    }
}
export default new parabank 