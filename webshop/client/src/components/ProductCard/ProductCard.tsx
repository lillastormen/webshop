import type { ProductCardProps } from '../../types/Product';


export default function ProductCard({ product }: ProductCardProps) {
    const isInStock = product.stock > 0;

    return (
        <article className='product-card'>
            <img
                src={product.imageUrl}
                alt={product.name}
                className='product-card-name'
            />

            <div className='product-card-content'>
                <h3>{product.name}</h3>
                <p>{product.price} kr</p>
                <p>{isInStock ? 'In stock' : 'Out of stock'}</p>
            </div>
        </article>
    )
}