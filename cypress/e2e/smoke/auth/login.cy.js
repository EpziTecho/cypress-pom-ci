import LoginPage from "../../pages/LoginPage";

const loginPage = new LoginPage();

describe("Inicio de sesión", () => {
  beforeEach(() => {
    loginPage.visit();
  });

  it("debe iniciar sesión con credenciales válidas", () => {
    cy.env(
      ["USER_EMAIL", "USER_PASSWORD"],
      { log: false }
    ).then(({ USER_EMAIL, USER_PASSWORD }) => {
      if (!USER_EMAIL) {
        throw new Error(
          "La variable CYPRESS_USER_EMAIL no está configurada"
        );
      }

      if (!USER_PASSWORD) {
        throw new Error(
          "La variable CYPRESS_USER_PASSWORD no está configurada"
        );
      }

      loginPage.login(USER_EMAIL, USER_PASSWORD);
    });

    cy.url().should("include", "/inventory.html");

    cy.get(".inventory_list")
      .should("be.visible");
  });
});