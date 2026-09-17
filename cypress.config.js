const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://www.automationexercise.com",
    specPattern: "cypress/e2e/**/*.cy.js",
    video: false,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
