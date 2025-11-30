import "./products.css"
import React from "react"
import Product from "../Product/Product"
import { productData } from "../../assets/data"
export default function Products() {
    return (
        <>
            <div className="productsContainer">
                {
                    productData.map((product, index) =>
                        <Product key={index} data={product} />
                    )
                }
            </div>
        </>
    )
}