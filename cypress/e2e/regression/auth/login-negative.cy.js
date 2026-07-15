import loginPage from "../../../pages/LoginPage";
import users from "../../../fixtures/users.json";

describe("[REGRESSION] Validaciones negativas de autenticación", () => {
    beforeEach(() => {
        loginPage.visit();

        loginPage.elements.usernameInput().should("be.visible");

        loginPage.elements.passwordInput().should("be.visible");

        loginPage.elements.loginButton().should("be.visible").and("be.enabled");
    });

    it("AUTH-002 | No debe iniciar sesión con credenciales incorrectas", () => {
        loginPage.login(users.invalidUser.username, users.invalidUser.password);

        loginPage.validateErrorMessage(users.errors.invalidCredentials);

        cy.location("pathname").should("eq", "/");
    });

    it("AUTH-003 | Debe mostrar un error cuando el usuario está bloqueado", () => {
        loginPage.login(users.lockedUser.username, users.lockedUser.password);

        loginPage.validateErrorMessage(users.errors.lockedUser);

        cy.location("pathname").should("eq", "/");
    });

    it("AUTH-004 | Debe solicitar el usuario cuando se envía el formulario vacío", () => {
        loginPage.clickLogin();

        loginPage.validateErrorMessage(users.errors.usernameRequired);

        loginPage.elements.usernameInput().should("have.class", "error");
    });

    it("AUTH-005 | Debe solicitar la contraseña cuando solo se ingresa el usuario", () => {
        loginPage.enterUsername(users.validUser.username);

        loginPage.clickLogin();

        loginPage.validateErrorMessage(users.errors.passwordRequired);

        loginPage.elements.passwordInput().should("have.class", "error");
    });

    it("AUTH-006 | Debe permitir cerrar el mensaje de error", () => {
        loginPage.login(users.invalidUser.username, users.invalidUser.password);

        // Evita que el caso pase cerrando un mensaje incorrecto.
        loginPage.validateErrorMessage(users.errors.invalidCredentials);

        loginPage.closeErrorMessage();

        loginPage.elements.errorMessage().should("not.exist");
    });
});
