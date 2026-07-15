class InventoryPage {
    elements = {
        title: () => cy.getBySel("title"),
        inventoryList: () => cy.getBySel("inventory-list"),
        inventoryItem: () => cy.getBySel("inventory-item"),
        shoppingCartLink: () => cy.getBySel("shopping-cart-link"),
    };

    validateInventoryPage() {
        cy.location("pathname").should("eq", "/inventory.html"); // Verifica que la URL actual sea la esperada para la página de inventario. Esto asegura que el usuario se encuentre en la página correcta antes de realizar más acciones o validaciones.

        this.elements.title().should("be.visible").and("have.text", "Products"); // Verifica que el título de la página de inventario sea visible y tenga el texto esperado "Products". Esto asegura que la interfaz de usuario esté mostrando correctamente el título de la página.

        this.elements.inventoryList().should("be.visible"); // Verifica que la lista de inventario sea visible en la página. Esto asegura que los elementos de inventario estén presentes y listos para ser interactuados.

        this.elements.inventoryItem().should("have.length.greaterThan", 0); // Verifica que haya al menos un elemento de inventario en la lista. Esto asegura que la página de inventario esté mostrando correctamente los productos disponibles para el usuario.
    }
}

export default new InventoryPage();
