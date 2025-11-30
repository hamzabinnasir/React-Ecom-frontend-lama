import "./productlist.css"
import React from "react"
import Navbar from "../../components/Navbar/Navbar"
import Annoucement from "../../components/Annoucement/Annoucement"
import Products from "../../components/Products/Products"
import NewsLetter from "../../components/NewsLetter/NewsLetter"
import Footer from "../../components/Footer/Footer"
export default function ProductList() {
    return (
        <>
            <Navbar />
            <Annoucement />
            <div className="filterProductSection">
                <h1>Dresses</h1>
                <div className="filterProductsContainer">
                    <div className="filterProduct filterProductLeft">
                        <h2>Filter Products:</h2>
                        <select className="select selectColor">
                            <option value="white">White</option>
                            <option value="black">Black</option>
                            <option value="red">Red</option>
                            <option value="blue">Blue</option>
                            <option value="yellow">Yellow</option>
                            <option value="green">Green</option>
                        </select>
                        <select className="select selectSize">
                            <option value="xs">XS</option>
                            <option value="s">S</option>
                            <option value="m">M</option>
                            <option value="l">L</option>
                            <option value="xl">XL</option>
                        </select>
                    </div>

                    <div className="filterProduct filterProductRight">
                        <h2>Sort Products:</h2>
                        <select className="select sortSelect">
                            <option value="newest">Newest</option>
                            <option value="priceAsc">Price (asc)</option>
                            <option value="priceDesc">Price (desc)</option>
                        </select>
                    </div>
                </div>
            </div>
            <Products />
            <NewsLetter />
            <Footer />
        </>
    )
}