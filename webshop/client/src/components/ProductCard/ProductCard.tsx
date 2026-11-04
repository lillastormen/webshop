import type { ProductCardProps } from '../../types/Product';
import './ProductCard.css'


export default function ProductCard({ product }: ProductCardProps) {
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
                <h3>{product.name}</h3>
                <p>{product.price} kr</p>
                <p>{isInStock ? 'In stock' : 'Out of stock'}</p>
            </div>
        </article>
    )
}