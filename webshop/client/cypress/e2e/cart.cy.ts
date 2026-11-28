describe('Cart', () => {
    beforeEach(() => {
        cy.intercept('GET', '**/api/products*', {
            body: [
                {
                    id: 1,
                    name: 'Test T-shirt',
                    description: 'A test T-shirt',
                    price: 100,
                    stock: 3,
                    imageUrl: '/test-tshirt.jpg',
                    categoryId: 1
                }
            ]
        }).as('getProducts');

        cy.intercept('GET', '**/api/categories*', {
            body: [{ id: 1, name: 'Clothing'}]
        }).as('getCategories');

        cy.visit('/products');
        cy.wait(['@getProducts', '@getCategories']);
        
    });

    it('combines repeated additions into one cart row', () => {
        cy.get('[data-cy="add-to-cart"]').click();
        cy.get('[data-cy="add-to-cart"]').click();
        cy.get('[data-cy="cart-link"]').click();

    cy.get('[data-cy="cart-item"]')
        .should('have.length', 1)
        .and('contain.text', 'Test T-shirt');

    cy.get('[data-cy="cart-quantity"]')
        .should('have.text', '2');
})

});
