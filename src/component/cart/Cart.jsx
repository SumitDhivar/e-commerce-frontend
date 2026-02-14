import { useContext } from "react";
import { useParams } from "react-router-dom"
import { CartContext } from "../../context/CartProvider";
import delet from '../../assets/delete.png';

const Cart = () => {

    const {cart} = useContext(CartContext)

    const item = cart.map(p => {
        return (
            <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.price}</td>
                <td>
                    <button onClick={() => console.log("deleted")}><img src={delet} alt="Delete" width="20" height="20"/></button>
                </td>
            </tr>
        )
    })
    if (cart.length > 0) {
        return (<>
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
            </table></>)
    }
    else {
        return <h2>Out of Stock</h2>
    }
}

export default Cart