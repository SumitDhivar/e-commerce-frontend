import { createContext, useState, useEffect, useContext } from "react";
import { AuthContext } from "./AuthProvider.jsx";

export const OrderContext = createContext();

export const OrderProvider = (props) => {
    const [orders, setOrders] = useState([]);
    const { isLoggedIn } = useContext(AuthContext); // we need the username technically, but let's assume we fetch it or store it later.
    const [username, setUsername] = useState(localStorage.getItem('username') || ''); // Retrieve from localstorage or auth context ideally

    const fetchOrders = async (user) => {
        if (!user) return;
        try {
            const response = await fetch(`http://localhost:8000/orders/${user}`);
            const data = await response.json();
            if (response.ok) {
                setOrders(data);
            }
        } catch (error) {
            console.error('Error fetching orders:', error);
        }
    };

    const placeOrder = async (user) => {
        try {
            const response = await fetch('http://localhost:8000/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: user })
            });
            const data = await response.json();
            if (response.ok) {
                // Refresh orders
                fetchOrders(user);
                return true;
            } else {
                alert(data.error || 'Failed to place order');
                return false;
            }
        } catch (error) {
            console.error('Error placing order:', error);
            return false;
        }
    };

    // Need to save username somehow when logged in. For now, assuming standard usage where it's passed in.

    return (
        <OrderContext.Provider value={{ orders, fetchOrders, placeOrder, username, setUsername }}>
            {props.children}
        </OrderContext.Provider>
    );
};

export default OrderProvider;
