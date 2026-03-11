import { useContext, useEffect } from "react";
import { OrderContext } from "../../context/OrderProvider";
import { AuthContext } from "../../context/AuthProvider";
import { useNavigate } from "react-router-dom";

const OrderHistory = () => {
    const { orders, fetchOrders } = useContext(OrderContext);
    const { isLoggedIn } = useContext(AuthContext); // In a real app we'd fetch the actual username from context or token
    const navigate = useNavigate();

    // For this simple example we are retrieving from localStorage since it was set there or we can just ask for login
    const username = localStorage.getItem('username');

    useEffect(() => {
        if (!isLoggedIn || !username) {
            navigate('/login');
            return;
        }
        fetchOrders(username);
    }, [isLoggedIn, username, fetchOrders, navigate]);

    if (!isLoggedIn) {
        return <div className="p-4">Please login to view your orders.</div>;
    }

    return (
        <div className="container mx-auto p-4">
            <h2 className="text-2xl font-bold mb-4">Your Orders</h2>
            {orders.length === 0 ? (
                <p>You have no past orders.</p>
            ) : (
                <div className="space-y-4">
                    {orders.map((order) => (
                        <div key={order.id} className="border rounded p-4 shadow-sm bg-white">
                            <div className="flex justify-between border-b pb-2 mb-2">
                                <span className="font-semibold">Order #{order.id}</span>
                                <span className="text-gray-600">{new Date(order.created_at).toLocaleString()}</span>
                            </div>
                            <div className="mb-2">
                                <span className="font-bold">Total:</span> ${parseFloat(order.total_amount).toFixed(2)}
                            </div>
                            <div className="mt-2">
                                <h4 className="font-medium text-sm text-gray-700 uppercase mb-1">Items</h4>
                                <ul className="list-disc pl-5">
                                    {order.items && order.items.map(item => (
                                        <li key={item.id} className="text-sm">
                                            {item.name} - ${parseFloat(item.price).toFixed(2)}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default OrderHistory;
