import "./home.css"
import React from "react"
import Annoucement from "../../components/Annoucement/Annoucement"
import Navbar from "../../components/Navbar/Navbar"
import Slider from "../../components/Slider/Slider"
import Categories from "../../components/Categories/Categories"
import Products from "../../components/Products/Products"
import NewsLetter from "../../components/NewsLetter/NewsLetter"
import Footer from "../../components/Footer/Footer"
export default function Home() {
    return (
        <>
            <Navbar />
            <Annoucement />
            <Slider />
            <Categories />
            <Products />
            <NewsLetter />
            <Footer />
        </>
    )
}