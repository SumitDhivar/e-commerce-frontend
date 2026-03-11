import { useContext, useState } from "react"
import { Link } from "react-router-dom"
import { AuthContext } from "../../context/AuthProvider"
import cart from '../../assets/cart.jpg';
import { CartContext } from "../../context/CartProvider"


const Navbar = () => {

    const { isLoggedIn } = useContext(AuthContext)
    const { totalCount } = useContext(CartContext)

    return (
        <nav className="navbar">
            <ul>
                {!isLoggedIn && <><li><Link to="login">Login</Link> </li>
                    <li><Link to='register'>Register</Link>  </li>
                </>
                }
                <li><Link to="products">Products</Link> </li>
                <li><Link to="users">Users</Link> </li>
                {
                    isLoggedIn && <>
                        <li><Link to="cart/sachin">Cart {totalCount > 0 && <span className="cart-badge">{totalCount}</span>}</Link> </li>
                        <li><Link to="logout" replace>Logout</Link>  </li> </>
                }
            </ul>
        </nav>
    )
}

export default Navbar