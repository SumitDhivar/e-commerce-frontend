import { createContext, useState, useEffect } from "react";

export const ProductContext = createContext();

const ProductProvider = (props) => {

    const [products, setProducts] = useState([]);

    const fetchProducts = async () => {
        try {
            const response = await fetch('http://localhost:8000/products');
            const data = await response.json();
            setProducts(data);
        } catch (error) {
            console.error('Error fetching products:', error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <ProductContext.Provider value={{ products, setProducts, fetchProducts }}>
            {props.children}
        </ProductContext.Provider>
    )
}

export default ProductProvider;