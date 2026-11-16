import { useState } from "react";
import type { CartItem } from "../types/Cart";
import type { Product } from "../types/Product";

export function useCart() {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);

    function addItem(product: Product) {
        setCartItems((items) => [...items, { product, quantity: 1 }])
    }

    return { cartItems, addItem };
}
