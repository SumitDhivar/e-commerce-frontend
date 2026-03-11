import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

const CartProvider = (props) => {

    const [cart, setCart] = useState([]);

    const fetchCart = async () => {
        try {
            const response = await fetch('http://localhost:8000/carts');
            const data = await response.json();
            setCart(data);
        } catch (error) {
            console.error('Error fetching cart:', error);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    const addToCart = async (product) => {
        try {
            const response = await fetch('http://localhost:8000/carts/addtocart', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(product)
            });
            if (response.ok) {
                fetchCart(); // Refresh cart from server
            }
        } catch (error) {
            console.error('Error adding to cart:', error);
        }
    };

    const removeFromCart = async (id) => {
        try {
            const response = await fetch(`http://localhost:8000/carts/${id}`, {
                method: 'DELETE'
            });
            if (response.ok) {
                fetchCart(); // Refresh cart from server
            }
        } catch (error) {
            console.error('Error removing from cart:', error);
        }
    };

    const totalCount = cart.length; // Simply count the items in the backend-synced cart

    return (
        <CartContext.Provider value={{ addToCart, cart, totalCount, removeFromCart }}>
            {props.children}
        </CartContext.Provider>
    )
}

export default CartProvider;