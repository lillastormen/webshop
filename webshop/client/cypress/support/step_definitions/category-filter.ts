import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given('the product catalogue contains products from different categories', () => {
    cy.intercept('GET', "**/api/products*", {
        fixture: 'products.json',
    }).as('getProducts');

    cy.intercept('GET', "**/api/categories*", {
        fixture: "categories.json",
    }).as('getCategories');

    cy.visit("/products");

    cy.wait(['@getProducts', '@getCategories']);

    cy.get('.product-card').should('have.length', 4);
});

When('I select the {string} category', (category: string) => {
    cy.get('[data-cy="category-filter"]')
        .select(category);
})

When('I select the {string} option', (option: string) => {
    cy.get('[data-cy="category-filter"]')
        .select(option);
});

Then('I should see only Electronics products', () => {
    cy.get('.product-card')
        .should('have.length', 2);

    cy.get('.product-grid')
        .should('contain.text', 'Headphones')
        .and('contain.text', 'Keyboard')
        .and('not.contain.text', 'T-shirt')
        .and('not.contain.text', 'Nail Polish')
});

Then('all products should be displayed', () => {
    cy.get('.product-card')
        .should('have.length', 4);

    cy.get('.product-grid')
        .should('contain.text', 'T-shirt')
        .and('contain.text', 'Headphones')
        .and('contain.text', 'Nail Polish')
        .and('contain.text', 'Keyboard');
});

Then('I should see a message that no products were found', () => {
    cy.get('.product-card')
        .should('not.exist');

        cy.get('[data-cy="no-products"]')
            .should('be.visible')
            .and('contain.text', 'No products found')
});
