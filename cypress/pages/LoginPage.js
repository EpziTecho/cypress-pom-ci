class LoginPage {
    elements = {
        usernameInput: () => cy.getBySel("username"),
        passwordInput: () => cy.getBySel("password"),
        loginButton: () => cy.getBySel("login-button"),
        errorMessage: () => cy.getBySel("error"),
        errorButton: () => cy.getBySel("error-button"),
    };

    visit() {
        cy.visit("/");
    }

    enterUsername(username) {
        if (typeof username !== "string" || username.trim() === "") {
            throw new Error(
                `Username inválido recibido por LoginPage: ${username}`,
            );
        }

        this.elements
            .usernameInput()
            .should("be.visible")
            .clear()
            .type(username)
            .should("have.value", username);
    }

    enterPassword(password) {
        if (typeof password !== "string" || password.trim() === "") {
            throw new Error("Password inválido recibido por LoginPage");
        }

        this.elements
            .passwordInput()
            .should("be.visible")
            .clear()
            .type(password, { log: false })
            .should("have.value", password);
    }

    clickLogin() {
        this.elements
            .loginButton()
            .should("be.visible")
            .and("be.enabled")
            .click();
    }

    login(username, password) {
        // El orden es obligatorio:
        // 1. Usuario
        // 2. Contraseña
        // 3. Clic
        this.enterUsername(username);
        this.enterPassword(password);
        this.clickLogin();
    }

    validateErrorMessage(expectedMessage) {
        this.elements
            .errorMessage()
            .should("be.visible")
            .and("contain.text", expectedMessage);
    }

    closeErrorMessage() {
        this.elements.errorButton().should("be.visible").click();
    }
}

export default new LoginPage();
