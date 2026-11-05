describe('Product catalogue', () => {
    it('navigates to the correct page', () => {
        cy.intercept('GET', "**/api/products*", (req) => {
            delete req.headers['if-none-match'];
            delete req.headers['if-modified-since'];
        }).as('getProducts');

        cy.visit("/products");

        cy.wait("@getProducts").then(({ response }) => {
            expect(response?.statusCode).to.eq(200);
       
        
        const products = response?.body;

        // eslint-disable-next-line @typescript-eslint/no-unused-expressions
        expect(products).to.be.an('array').that.is.not.empty;
            
        cy.get('[data-cy="product-link"]');

        cy.get('.product-card')
            .should('have.length', products.length)
            .should('contain.text', products[0].name)
        });
    });
});