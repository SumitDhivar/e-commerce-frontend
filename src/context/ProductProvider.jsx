import { createContext, useState } from "react";

export const ProductContext = createContext();

const ProductProvider = (props) => {

    let original = [{id:1,name:"phone",price:100},
                    {id:2,name:"tv",price:200},
                    {id:3,name:"laptop",price:300}];
    
    return (
        <ProductContext.Provider value={{original }}>
            {props.children}
        </ProductContext.Provider>
    )
}

export default ProductProvider;