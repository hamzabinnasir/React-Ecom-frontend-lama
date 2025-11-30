import "./category.css"
import { useNavigate } from "react-router-dom"
import React from "react"
export default function Category({ data }) {
    const navigate = useNavigate()
    return (
        <>
            <div className="category">
                <img src={data.img} alt="no img" />
                <div className="categoryContext">
                    <h2>{data.title}</h2>
                    <button onClick={()=>navigate("/productList")} id="categoryBtn">Shop Now</button>
                </div>
            </div>
        </>
    )
}