import "./categories.css"
import React from "react"
import Category from "../Category/Category"
import { categoryData } from "../../assets/data"
export default function Categories() {
    return (
        <>
            <div className="categoryContainer">
                {
                    categoryData.map((category, index) =>
                        <Category key={index} data={category} />
                    )
                }
            </div>
        </>
    )
}