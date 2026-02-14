import { useContext, useState } from "react"
import { Link } from "react-router-dom"
import { AuthContext } from "../../context/AuthProvider"
import cart from '../../assets/cart.jpg';
import { CartContext } from "../../context/CartProvider"


const Navbar = () =>{

    const {isLoggedIn} = useContext(AuthContext)
    const {totalCount} = useContext(CartContext)

    return(
        <ul>
            { !isLoggedIn && <><li><Link to="login">Login</Link> </li>
                               <li><Link to='register'>Register</Link>  </li>
                             </>
            }
            <li><Link to="products">Products</Link> </li>
            { 
             isLoggedIn && <>
             <li><Link to="cart/sachin"><img src={cart} alt="Cart" width="20" height="20"/>{totalCount > 0 && totalCount}</Link> </li>
             <li><Link to="logout" replace>Logout</Link>  </li> </>
            }
        </ul>
    )
}

export default Navbar