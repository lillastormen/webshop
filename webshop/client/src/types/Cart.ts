import type { Product } from "./Product"

export type CartItem = {
    product: Product;
    quantity: number
    price: number
};

export type CartProps = {
    items: CartItem[];
    increaseQuantity: (productId: number) => void;
    decreaseQuantity: (productId: number) => void;
    removeItem: (productId: number) => void;
}