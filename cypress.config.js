const { defineConfig } = require('cypress')
const fs = require('fs')
const csv = require('csv-parser')

module.exports = {
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      on('task', {
        parseCsv(filePath) {
          return new Promise((resolve, reject) => {
            const results = [];
            fs.createReadStream(filePath)
              .pipe(csv())
              .on('data', (data) => results.push(data))
              .on('end', () => {
                console.log(`Successfully parsed ${results.length} rows from CSV.`);
                resolve(results);
              })
              .on('error', (err) => reject(err));
          });
        },
      });
      return config;
    },
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
  },
};