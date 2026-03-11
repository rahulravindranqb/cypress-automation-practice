// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'


// This file is processed and loaded automatically before your test files.
// It is a great place to put global configuration and setup.

Cypress.on('uncaught:exception', (err, runnable) => {
  // Return false here to prevent Cypress from failing the test
  // when an application error is thrown.

  // We are specifically ignoring the 'jQuery is not defined' error 
  // and other related errors common on this specific site.
  if (err.message.includes('jQuery is not defined') || err.message.includes('a is not a function')) {
    return false;
  }
  
  // If it's a different, critical error, still let Cypress fail the test
  return true;
});