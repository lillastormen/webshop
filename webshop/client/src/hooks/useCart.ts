import { useEffect, useState } from "react";
import type { CartItem } from "../types/Cart";
import type { Product } from "../types/Product";

export function useCart() {
    const [cartItems, setCartItems] = useState<CartItem[]>(() => {
        try {
            const savedCart = localStorage.getItem('cart');
            return savedCart ? JSON.parse(savedCart) : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems])

    function addItem(product: Product) {
        if (product.stock <= 0) return; 
        
        setCartItems((items) => {
            const isInCart = items.some(
                (item) => item.product.id === product.id
            );

            if(!isInCart) {
                const newCartItem = { product, quantity: 1 };
                return [...items, newCartItem];
            }

            return items.map((item) => 
                item.product.id === product.id &&
                item.quantity < product.stock
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )   
           
        });
    }

    function removeItem(productId: number) {
        setCartItems((items) => 
        items.filter((item) => item.product.id !== productId))
    }

    function increaseQuantity(productId: number) {
        setCartItems((items) =>
            items.map((item) =>
                item.product.id === productId &&
                item.quantity < item.product.stock  
                    ? { ...item, quantity: item.quantity + 1 } 
                    : item
            )
        );
    }

    function decreaseQuantity(productId: number) {
        setCartItems((items) =>
            items.map((item) =>
                item.product.id === productId &&
                item.quantity > 1
                    ? { ...item, quantity: item.quantity - 1}
                    : item
            )
        );
    }

 
    return { 
        cartItems, 
        addItem, 
        removeItem,
        increaseQuantity,
        decreaseQuantity 
    };
}
