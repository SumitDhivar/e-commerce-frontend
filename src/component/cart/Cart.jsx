import { useContext } from "react";
import { CartContext } from "../../context/CartProvider";
import { OrderContext } from "../../context/OrderProvider";
import delet from '../../assets/delete.png';
import { useNavigate } from "react-router-dom";

const Cart = () => {

    const { cart, removeFromCart } = useContext(CartContext)
    const { placeOrder, username } = useContext(OrderContext)
    const navigate = useNavigate();

    const handlePlaceOrder = async () => {
        const currentUser = username || localStorage.getItem('username');
        if (!currentUser) {
            alert("Please login first to place an order.");
            return;
        }
        const success = await placeOrder(currentUser);
        if (success) {
            alert("Order placed successfully!");
            navigate('/orders');
        }
    }

    const item = cart.map(p => {
        return (
            <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.price}</td>
                <td>
                    <div className="action-buttons">
                        <button className="danger-btn" onClick={() => removeFromCart(p.id)}><img src={delet} className="delete-icon" alt="Delete" width="20" height="20" /></button>
                    </div>
                </td>
            </tr>
        )
    })

    // Calculate total price for display
    const totalPrice = cart.reduce((total, p) => total + parseFloat(p.price), 0);

    if (cart.length > 0) {
        return (<>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Name</th>
                            <th>Price</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {item}
                    </tbody>
                </table>
                <div style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f9f9f9', borderRadius: '5px', marginTop: '10px' }}>
                    <h3>Total: ${totalPrice.toFixed(2)}</h3>
                    <button
                        onClick={handlePlaceOrder}
                        style={{ padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px' }}
                    >
                        Place Order
                    </button>
                </div>
            </div></>)
    }
    else {
        return <h2>Your cart is empty</h2>
    }
}

export default Cart