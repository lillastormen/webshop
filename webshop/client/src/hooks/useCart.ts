import { useState } from "react";
import type { CartItem } from "../types/Cart";
import type { Product } from "../types/Product";

export function useCart() {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);

    function addItem(product: Product) {
        setCartItems((items) => {
            const isInCart = items.some(
                (item) => item.product.id === product.id
            );

            if(!isInCart) {
                const newCartItem = { product, quantity: 1 };
                return [...items, newCartItem];
            }

            return items.map((item) => 
                item.product.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )   
           
        });
    }

    return { cartItems, addItem };
}
