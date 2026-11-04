import type { Product } from '../../types/Product';
import ProductCard from './ProductCard.tsx';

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

    it('displays product name and price', () => {
        cy.mount(<ProductCard product={product} />)

        cy.contains('T-shirt').should('be.visible');
        cy.contains('199').should('be.visible')
    });

    it('shows when a product is out of stock', () => {
        cy.mount(<ProductCard product={{ ...product, stock: 0 }}/>)

        cy.contains('Out of stock').should('be.visible');
    });

    it('displays the product image', () => {
        cy.mount(<ProductCard product={product} />);

        cy.get('img')
            .should('have.attr', 'src', product.imageUrl);
    });

    it('links to the correct product page', () => {
        cy.mount(<ProductCard product={product} />)

        cy.get(`[data-cy="product-link"]`)
            .should('have.attr', 'href', `/products/${product.id}`)
    })
})