import { useState, useContext, useEffect } from "react";
import ProductFilter from "./ProductFilter";
import { CartContext } from "../../context/CartProvider";
import delet from '../../assets/delete.png';
import { ProductContext } from "../../context/ProductProvider";

const Products = () => {

    const { products: originalProducts, fetchProducts } = useContext(ProductContext);

    const [products, setProducts] = useState([]);
    const { addToCart } = useContext(CartContext)

    useEffect(() => {
        setProducts(originalProducts);
    }, [originalProducts]);

    const handleProductFiltering = (criteria) => {
        if (criteria === 'cheaper') {
            let sorted = [...products].sort((p1, p2) => p1.price - p2.price)
            setProducts(sorted)
        }
        else if (criteria === 'expensive') {
            let sorted = [...products].sort((p1, p2) => p2.price - p1.price)
            setProducts(sorted)
        }
        else {
            setProducts(originalProducts);
        }
    }
    const deleteProduct = async (id) => {
        const confirmation = confirm('are you sure to delete ' + id)
        if (confirmation) {
            try {
                const response = await fetch(`http://localhost:8000/products/${id}`, { method: 'DELETE' });
                if (response.ok) {
                    fetchProducts(); // Refresh products list
                }
            } catch (error) {
                console.error("Error deleting product", error);
            }
        }
    }
    //use map() function
    const productList = products.map(p => {
        return (
            <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.price}</td>
                <td>
                    <div className="action-buttons">
                        <button onClick={() => addToCart(p)}>Add to cart</button>
                        <button className="danger-btn" onClick={() => deleteProduct(p.id)}><img src={delet} className="delete-icon" alt="Delete" width="20" height="20" /></button>
                    </div>
                </td>
            </tr>
        )
    })
    if (products.length > 0) {
        return (<>
            <div className="filters">
                <ProductFilter type={handleProductFiltering}></ProductFilter>
            </div>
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
                        {productList}
                    </tbody>
                </table>
            </div>
        </>)
    }
    else {
        return <h2>Out of Stock</h2>
    }
}
export default Products
