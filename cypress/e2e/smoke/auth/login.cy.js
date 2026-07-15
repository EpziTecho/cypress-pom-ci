import loginPage from "../../../pages/LoginPage";
import inventoryPage from "../../../pages/InventoryPage";

describe("[SMOKE] Autenticacion de usuarios", () => {
    beforeEach(() => {
        loginPage.visit();
    });

    it("AUTH-001 Debe iniciar sesion con credenciales validas", () => {
        cy.fixture("users").then(({ validUser }) => {
            loginPage.clickLogin(validUser.username, validUser.password);
        });

        inventoryPage.validateInventoryPage();
    });
});
