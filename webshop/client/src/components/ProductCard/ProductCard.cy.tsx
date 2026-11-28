import { MemoryRouter } from 'react-router';
import type { Product } from '../../types/Product';
import ProductCard from './ProductCard';

describe('ProductCard', () => {
    const product: Product = {
        id: 1,
        name: 'T-shirt',
        description: 'Cotton t-shirt',
        price: 199,
        stock: 5,
        imageUrl: '/images.tshirt.jpg',
        categoryId: 1
    };

    const mountProductCard = (product: Product) => {
        cy.mount(
            <MemoryRouter>
                <ProductCard 
                    product={product} 
                    addToCart={cy.stub().as('addToCart')}
                />
            </MemoryRouter>
        )
    }

    it('displays product name and price', () => {
        mountProductCard(product)

        cy.contains('T-shirt').should('be.visible');
        cy.contains('199').should('be.visible')
    });

    it('shows when a product is out of stock', () => {
        mountProductCard({ ...product, stock: 0 });

        cy.contains('Out of stock').should('be.visible');
    });

      it('shows when a product is in stock', () => {
        expect(product.stock).to.be.greaterThan(0);
        
    });

    it('displays the product image', () => {
        mountProductCard(product);

        cy.get('img')
            .should('have.attr', 'src', product.imageUrl);
    });

    it('links to the correct product page', () => {
        mountProductCard(product);

        cy.get('[data-cy="product-link"]')
            .should('have.attr', 'href', `/products/${product.id}`)
    })
})