import "./App.css"
import React from "react"
import Home from "./Pages/Home/Home"
import ProductList from "./Pages/ProductList/ProductList"
import Product from "./Pages/Product/Product"
import Register from "./components/Register/Register"
import Login from "./components/Login/Login"
import Cart from "./Pages/Cart/Cart"
import {BrowserRouter, Routes, Route} from "react-router-dom"
export default function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/productList" element={<ProductList/>}/>
      <Route path="/product/:123" element={<Product/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/cart" element={<Cart/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}