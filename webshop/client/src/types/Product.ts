export interface Product {
    id: number,
    name: string,
    description: string | null,
    price: number,
    stock: number,
    imageUrl: string,
    categoryId: number
}

export interface ProductCardProps {
    product: Product
    showDescription?: boolean,
    layout?: 'catalog' | 'detail',
    addToCart: (product: Product) => void
}

export interface ProductsPageProps {
    addToCart: (product: Product) => void;
}

export interface ProductPageProps {
    addToCart: (product: Product) => void;
}

export type CreateProductInput = Omit<Product, "id">;

export type UpdateProductInput = Partial<CreateProductInput>;

export interface ProductImageProps {
    src: string,
    alt: string,
    layoutDetail?: boolean,
    thumbnail?: boolean
}