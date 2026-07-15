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
import "./commands"; // Importa el archivo commands.js que contiene comandos personalizados para Cypress . Esto permitira usar selectores asi como cy.getBySel('selector') en lugar de cy.get('[data-test="selector"]') para obtener elementos por su atributo data-test. Esto hace que el código sea más legible y fácil de mantener.
