//checks if data returned by backend is actually displayed in the FE
describe('Product catalogue', () => {
    it('displays products fetched from the backend', () => {
        cy.intercept('GET', "**/api/products*", (req) => {
            delete req.headers['if-none-match'];
            delete req.headers['if-modified-since'];
        }).as('getProducts');

        cy.visit("/products");

        cy.wait("@getProducts").then(({ response }) => {
            expect(response?.statusCode).to.eq(200);
        
        const products = response?.body;

        expect(products)
            .to.be.an('array')
            .and.have.length.greaterThan(0);

        cy.get('[data-cy="product-link"]')
            .should('have.length', products.length)
            .should('contain.text', products[0].name);  
        });
    });
});