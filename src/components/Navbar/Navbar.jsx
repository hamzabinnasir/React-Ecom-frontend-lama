import "./navbar.css"
import React from "react"
import { Link } from "react-router-dom"
// Importing Icons
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
export default function Navbar() {
    return (
        <>
            <nav id="navbar">
                <div className="navLeft">
                    <p>EN</p>
                    <div className="searchBox">
                        <input type="text" />
                        <SearchIcon className="icon searchIcon" />
                    </div>
                </div>
                <div className="navCenter">
                    <Link className="link" to={"/"}>
                        <h1>Hamza.</h1>
                    </Link>
                </div>
                <div className="navRight">
                    <Link className="link" to={"/register"}>
                        <li>Register</li>
                    </Link>
                    <Link className="link" to={"/login"}>
                        <li>Sign In</li>
                    </Link>
                    <div className="cartIconDiv">
                        <ShoppingCartOutlinedIcon className="icon cartIcon" />
                        <p className="cartCirlce">4</p>
                    </div>
                </div>
            </nav>
        </>
    )
}