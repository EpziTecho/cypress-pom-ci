const { defineConfig } = require("cypress");

//Configuracion para ejecutar pruebas en Cypress
module.exports = defineConfig({
    video: true,
    screenshotOnRunFailure: true,

    retries: {
        runMode: 1, 
        openMode: 0,
    },
    reporter :"junit",
    reporterOptions:{
        mochaFile: "reportes/junit-[hash].xml",
        toConsole:true,
    },

    defaultCommandTimeout: 10000, // Tiempo de espera predeterminado para comandos en milisegundos
    requestTimeout: 10000, // Tiempo de espera predeterminado para solicitudes en milisegundos
    responseTimeout: 30000, // Tiempo de espera predeterminado para respuestas en milisegundos
    pageLoadTimeout: 30000, // Tiempo de espera predeterminado para la carga de páginas en milisegundos

    viewportWidth: 1440, // Ancho de la ventana del navegador en píxeles
    viewportHeight: 900, // Altura de la ventana del navegador en píxeles

    e2e: {
        baseUrl: "https://www.saucedemo.com", // URL base para las pruebas end-to-end

        specPattern: "cypress/e2e/**/*.cy.js", // Patrón de búsqueda para los archivos de prueba end-to-end
        supportFile: "cypress/support/e2e.js", // Archivo de soporte para las pruebas end-to-end
        fixturesFolder: "cypress/fixtures", // Carpeta que contiene los archivos de datos de prueba (fixtures)

        testIsolation: true, // Habilita el aislamiento de pruebas para evitar interferencias entre ellas

        setupNodeEvents(on, config) {
            return config;
        },
    },
});
