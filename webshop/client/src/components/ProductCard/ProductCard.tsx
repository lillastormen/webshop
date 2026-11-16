import type { ProductCardProps } from '../../types/Product';
import { Link } from 'react-router';
import './ProductCard.css'

export default function ProductCard({ 
    product, 
    showDescription = false,
}: ProductCardProps) {
    const isInStock = product.stock > 0;

    return (
        <article className="product-card">
            <div className="product-card-img-wrapper">
                <img 
                    className="product-card-image"
                    src={product.imageUrl}
                    alt={product.name}
                />
            </div>
           
            <div className="product-card-content">
                <Link
                    to={`/products/${product.id}`}
                    data-cy="product-link"
                >
                    <h3>{product.name}</h3>
                    
                </Link>
                <p>{product.price} kr</p>
                <p>{isInStock ? 'In stock' : 'Out of stock'}</p>
              
                {showDescription && product.description && (
                    <p>{product.description}</p>
                )}
            </div>
        </article>
    )
}